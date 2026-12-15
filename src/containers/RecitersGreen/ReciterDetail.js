import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
  Pressable,
  Animated,
  Platform
} from "react-native";
import TrackPlayer, {
  useTrackPlayerEvents,
  Event,
  State,
  useProgress,
} from "react-native-track-player";
import { SURAH_NAMES } from "./surahNames";
import {
  WasilNewRecitersBTPlayIcon,
  WasilNewRecitersBTPauseIcon,
  SearchSVG,
  IslamicStoryPlayPreviousSVG,
  IslamicStoryPlayNextSVG,
  IslamicStoryPlayRewindSVG,
  IslamicStoryPlayForwardSVG,
  IslamicStoryGPlayAudioSVG,
  IslamicStoryGPauseAudioSVG,
  DuaListNumberGSVGG,
  WasilNewReciterBeatsGSvg,
  WasilNewPlaySmallWhiteSvg,
  WasilNewPauseSmallWhiteSvg,
  WasilNewPlayAllGSvg,
  WasilNewPauseAllGSvg
} from "../../assets/icons";
import { Colors } from "../../theme";
import { savePlayerState } from "./playerStorage";
const RECITER_ARTWORK =
  "https://res.cloudinary.com/daof5pne5/image/upload/v1786029254/notificationbg.png";

export default function ReciterDetail({ route }) {
  const { reciterId } = route.params;
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [currentIndex, setCurrentIndex] = useState(null);
  const [activeTrack, setActiveTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playerLoadingTracks, setPlayerLoadingTracks] = 
  useState(false);
  const flatListRef = useRef(null);
  const isUserScrolling = useRef(false);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const progressBarWidth = useRef(0);
  const { position, duration } = useProgress(250);

   // Current surah
  const currentSurah = activeTrack?.chapterId
    ? SURAH_NAMES[activeTrack.chapterId]
    : null;

  // --------------------------------------------------
  // FETCH RECITATIONS
  // --------------------------------------------------

  const fetchRecitations = useCallback(async () => {
    setLoading(true);

    try {
      const response = await fetch(
        `https://api.quran.com/api/v4/chapter_recitations/${reciterId}`
      );

      if (!response.ok) {
        throw new Error(
          `Request failed: ${response.status}`
        );
      }

      const json = await response.json();

      const audioFiles = (json.audio_files || []).filter(
        (item) => item.audio_url
      );

      setData(audioFiles);
    } catch (error) {
      console.error("Recitations API error:", error);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [reciterId]);

  // --------------------------------------------------
  // SYNCHRONIZE PLAYER
  // --------------------------------------------------

  const syncPlayer = useCallback(async () => {
    try {
      const track = await TrackPlayer.getActiveTrack();
      const state = await TrackPlayer.getState();

      if (track?.reciterId === reciterId) {
        setActiveTrack(track);

        setCurrentIndex(
          await TrackPlayer.getActiveTrackIndex()
        );

        setIsPlaying(state === State.Playing);
      } else {
        setActiveTrack(null);
        setCurrentIndex(null);
        setIsPlaying(false);
      }
    } catch (error) {
      // TrackPlayer may not be initialized yet.
    }
  }, [reciterId]);

  useEffect(() => {
    fetchRecitations();
    syncPlayer();
  }, [fetchRecitations, syncPlayer]);

  // --------------------------------------------------
  // FILTER SURAH LIST
  // --------------------------------------------------

  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase();

    return data.filter((item) => {
      const surah = SURAH_NAMES[item.chapter_id];

      return (
        surah &&
        surah.english.toLowerCase().includes(query)
      );
    });
  }, [data, search]);

  // --------------------------------------------------
  // PLAYBACK EVENTS
  // --------------------------------------------------

  useTrackPlayerEvents(
    [Event.PlaybackTrackChanged, Event.PlaybackState],
    async (event) => {
      if (event.type === Event.PlaybackTrackChanged) {
        try {
          const track = await TrackPlayer.getActiveTrack();

          if (track?.reciterId === reciterId) {
            setActiveTrack(track);

            const index =
              await TrackPlayer.getActiveTrackIndex();

            setCurrentIndex(index);

            const visibleIndex = filteredData.findIndex(
              (item) =>
                Number(item.chapter_id) ===
                Number(track.chapterId)
            );

            if (
              !isUserScrolling.current &&
              visibleIndex >= 0
            ) {
              requestAnimationFrame(() => {
                flatListRef.current?.scrollToIndex({
                  index: visibleIndex,
                  animated: true,
                  viewPosition: 0.45,
                });
              });
            }
          } else {
            setActiveTrack(null);
            setCurrentIndex(null);
          }
        } catch (error) {
          console.log("Track change error:", error);
        }
      }

      if (event.type === Event.PlaybackState) {
        setIsPlaying(event.state === State.Playing);
      }
    }
  );

  // --------------------------------------------------
  // ANIMATED PROGRESS BAR
  // --------------------------------------------------

  useEffect(() => {
    if (!duration) {
      progressAnim.setValue(0);
      return;
    }

    Animated.timing(progressAnim, {
      toValue: Math.min(1, position / duration),
      duration: 180,
      useNativeDriver: false,
    }).start();
  }, [position, duration, progressAnim]);

  // --------------------------------------------------
  // SAVE PLAYER STATE
  // --------------------------------------------------

  useEffect(() => {
    if (currentIndex !== null) {
      savePlayerState();
    }
  }, [currentIndex, isPlaying, position]);

  // --------------------------------------------------
  // BUILD TRACK QUEUE
  // --------------------------------------------------

  const buildTracks = useCallback(() => {
    return data.map((item) => ({
      id: `${reciterId}-${item.chapter_id}`,

      url: item.audio_url,

      title:
        SURAH_NAMES[item.chapter_id]?.english ||
        `Surah ${item.chapter_id}`,

      artist: "Mishari Rashid al-Afasy",

      reciterId,

      chapterId: item.chapter_id,

      type: "reciter",

      artwork: RECITER_ARTWORK,
    }));
  }, [data, reciterId]);

  // --------------------------------------------------
  // PLAY ALL / PLAY SELECTED SURAH
  // --------------------------------------------------

  const startQueueAt = useCallback(
    async (index = 0) => {
      if (
        !data.length ||
        index < 0 ||
        index >= data.length
      ) {
        return;
      }

      setPlayerLoadingTracks(true);

      try {
        // Reset the old queue only when starting
        // a new playback queue.
        await TrackPlayer.reset();

        const tracks = buildTracks();

        await TrackPlayer.add(tracks);

        // Start from the requested surah.
        await TrackPlayer.skip(index);

        await TrackPlayer.play();

        const track = await TrackPlayer.getActiveTrack();

        setActiveTrack(track || null);
        setCurrentIndex(index);
        setIsPlaying(true);
      } catch (error) {
        console.error(
          "Unable to start recitation:",
          error
        );
      } finally {
        setPlayerLoadingTracks(false);
      }
    },
    [data, buildTracks]
  );

  // --------------------------------------------------
  // INDIVIDUAL SURAH PLAY BUTTON
  // --------------------------------------------------

  const onPressTrack = useCallback(
    async (item) => {
      const index = data.findIndex(
        (entry) =>
          Number(entry.chapter_id) ===
          Number(item.chapter_id)
      );

      if (index < 0) {
        return;
      }

      try {
        const track = await TrackPlayer.getActiveTrack();

        const sameTrack =
          track?.reciterId === reciterId &&
          Number(track?.chapterId) ===
            Number(item.chapter_id);

        if (sameTrack) {
          const state = await TrackPlayer.getState();

          if (state === State.Playing) {
            await TrackPlayer.pause();
            setIsPlaying(false);
          } else {
            await TrackPlayer.play();
            setIsPlaying(true);
          }

          return;
        }
      } catch (error) {
        console.log("Checking active track:", error);
      }

      // Play selected surah and keep the remaining
      // surahs in the queue.
      await startQueueAt(index);
    },
    [data, reciterId, startQueueAt]
  );

  // --------------------------------------------------
  // RESUME LISTENING
  // --------------------------------------------------

const resumeListening = useCallback(async () => {
  try {
    const track = await TrackPlayer.getActiveTrack();

    if (track?.reciterId === reciterId) {
      const state = await TrackPlayer.getState();

      if (state === State.Playing) {
        await TrackPlayer.pause();
        setIsPlaying(false);
      } else {
        await TrackPlayer.play();
        setIsPlaying(true);
      }

      setActiveTrack(track);

      setCurrentIndex(
        await TrackPlayer.getActiveTrackIndex()
      );
    } else {
      // No active track from this reciter.
      await startQueueAt(0);
    }
  } catch (error) {
    console.log('Playback control error:', error);
  }
}, [reciterId, startQueueAt]);

  // --------------------------------------------------
  // PLAY / PAUSE
  // --------------------------------------------------

  const togglePlayPause = async () => {
    try {
      const state = await TrackPlayer.getState();

      if (state === State.Playing) {
        await TrackPlayer.pause();
        setIsPlaying(false);
      } else {
        await TrackPlayer.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.warn("Playback control error:", error);
    }
  };

  // --------------------------------------------------
  // PREVIOUS / NEXT
  // --------------------------------------------------

  const playPrevious = async () => {
    try {
      await TrackPlayer.skipToPrevious();
    } catch (error) {
      console.log("Previous track unavailable");
    }
  };

  const playNext = async () => {
    try {
      await TrackPlayer.skipToNext();
    } catch (error) {
      console.log("Next track unavailable");
    }
  };

  // --------------------------------------------------
  // REWIND 10 SECONDS
  // --------------------------------------------------

  const rewind10 = async () => {
    try {
      const currentPosition =
        await TrackPlayer.getPosition();

      await TrackPlayer.seekTo(
        Math.max(0, currentPosition - 10)
      );
    } catch (error) {
      console.log("Rewind error:", error);
    }
  };

  // --------------------------------------------------
  // FORWARD 10 SECONDS
  // --------------------------------------------------

  const forward10 = async () => {
    try {
      const currentPosition =
        await TrackPlayer.getPosition();

      const trackDuration =
        await TrackPlayer.getDuration();

      await TrackPlayer.seekTo(
        Math.min(
          trackDuration,
          currentPosition + 10
        )
      );
    } catch (error) {
      console.log("Forward error:", error);
    }
  };

  // --------------------------------------------------
  // SEEK BAR
  // --------------------------------------------------

  const onProgressLayout = (event) => {
    progressBarWidth.current =
      event.nativeEvent.layout.width;
  };

  const onProgressPress = async (event) => {
    if (!duration || !progressBarWidth.current) {
      return;
    }

    const percentage = Math.max(
      0,
      Math.min(
        1,
        event.nativeEvent.locationX /
          progressBarWidth.current
      )
    );

    try {
      await TrackPlayer.seekTo(
        percentage * duration
      );
    } catch (error) {
      console.log("Seek error:", error);
    }
  };

  // --------------------------------------------------
  // FORMAT TIME
  // --------------------------------------------------

  const formatTime = (seconds = 0) => {
    const safeSeconds = Number.isFinite(seconds)
      ? seconds
      : 0;

    const minutes = Math.floor(safeSeconds / 60);

    const secs = Math.floor(safeSeconds % 60);

    return `${minutes}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // --------------------------------------------------
  // FLATLIST SCROLL ERROR HANDLER
  // --------------------------------------------------

  const onScrollToIndexFailed = (info) => {
    setTimeout(() => {
      flatListRef.current?.scrollToIndex({
        index: info.index,
        animated: true,
      });
    }, 300);
  };

   const showResume =
    !!activeTrack &&
    activeTrack.reciterId === reciterId;

  const activeChapterId = Number(
    activeTrack?.chapterId
  );

  if (loading) {
    return <ActivityIndicator size="large" style={{ marginTop: 50,backgroundColor:Colors.wasilgreenthemecolor }} />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <SearchSVG />
        <TextInput
          placeholder="Search Surah"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          placeholderTextColor={Colors.wasilgreentext}
          returnKeyType="search"
        />
      </View>

      {/* CONTINUE LISTENING / RESUME CARD */}

      {showResume && (
        <View style={styles.resumeCard}>
          <View style={styles.resumeArtwork}>
            
          </View>

          <View style={styles.resumeInfo}>
            <Text style={styles.resumeEyebrow}>
              Continue Listening
            </Text>

            <Text
              numberOfLines={1}
              style={styles.resumeTitle}
            >
              {currentSurah?.english ||
                activeTrack.title ||
                "Quran recitation"}
            </Text>


            <Text style={styles.resumeSubtitle}>
              Last Played Today
            </Text>

            <View style={styles.resumeProgressBg}>
              <View
                style={[
                  styles.resumeProgressFill,
                  {
                    width: `${
                      duration
                        ? Math.min(
                            100,
                            (position / duration) * 100
                          )
                        : 0
                    }%`,
                  },
                ]}
              />
            </View>
          </View>

         <TouchableOpacity
  style={styles.resumeButton}
  onPress={resumeListening}
  activeOpacity={0.85}>
  {isPlaying ? (
    <WasilNewPauseSmallWhiteSvg />
  ) : (
    <WasilNewPlaySmallWhiteSvg />
  )}

  <Text style={styles.resumeButtonText}>
    {isPlaying ? 'Pause' : 'Remume'}
  </Text>
</TouchableOpacity>
        </View>
      )}

      {/* PLAY ALL SURAHS */}

      <TouchableOpacity
  style={[
    styles.playAllButton,
    (!data.length || playerLoadingTracks) &&
      styles.disabledButton,
  ]}
  onPress={resumeListening}
  activeOpacity={0.85}
  disabled={!data.length || playerLoadingTracks}>
  <View style={styles.playAllIcon}>
    {playerLoadingTracks ? (
      <ActivityIndicator
        color={Colors.wasilgreenthemecolor}
        size="small"
      />
    ) : showResume && isPlaying ? (
      <WasilNewPauseAllGSvg />
    ) : (
      <WasilNewPlayAllGSvg />
    )}
  </View>

  <View style={styles.playAllCopy}>
    <Text style={styles.playAllTitle}>
      Play All Surahs
    </Text>

    <Text style={styles.playAllSubtitle}>
      From Al-Fatihah to An-Nas
    </Text>
  </View>

  <View style={styles.waveform}>
    <WasilNewReciterBeatsGSvg />
  </View>
</TouchableOpacity>

      {/* SURAH COUNT */}

      <Text style={styles.sectionLabel}>
        {data.length} Surahs
      </Text>

      {/* SURAHS LIST */}

 {filteredData.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.noMatch}>
            No surahs found
          </Text>
        </View>
      ) : (
        <FlatList
          ref={flatListRef}
          data={filteredData}
          keyExtractor={(item) =>
            item.chapter_id.toString()
          }
          onScrollToIndexFailed={
            onScrollToIndexFailed
          }
          onScrollBeginDrag={() => {
            isUserScrolling.current = true;
          }}
          onScrollEndDrag={() => {
            isUserScrolling.current = false;
          }}
          onMomentumScrollEnd={() => {
            isUserScrolling.current = false;
          }}
          contentContainerStyle={{
            paddingBottom: showResume ? 175 : 30,
          }}
          renderItem={({ item }) => {
            const surah = SURAH_NAMES[item.chapter_id];

            if (!surah) {
              return null;
            }

            const isCurrent =
              showResume &&
              activeChapterId ===
                Number(item.chapter_id);

            return (
              <View
                style={[
                  styles.row,
                  isCurrent && styles.activeRow,
                ]}
              >
                {/* SURAH NUMBER */}

                <View style={styles.numberWrap}>
                  <View style={styles.numberBadge}>
                    <Text
                      style={[
                        styles.numberText,
                        isCurrent &&
                          styles.activeNumberText,
                      ]}
                    >
                      {item.chapter_id}
                    </Text>
                  </View>
                </View>

                {/* ENGLISH NAME */}

                <View style={styles.left}>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.english,
                      isCurrent && styles.activeText,
                    ]}
                  >
                    {surah.english}
                  </Text>

                  <Text
                    numberOfLines={1}
                    style={[
                      styles.meaning,
                      isCurrent &&
                        styles.activeMeaning,
                    ]}
                  >
                    {surah.meaning}
                  </Text>
                </View>

                {/* ARABIC NAME */}

                <View style={styles.middle}>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.arabic,
                      isCurrent &&
                        styles.activeArabic,
                    ]}
                  >
                    {surah.arabic}
                  </Text>
                </View>

                {/* PLAY / PAUSE */}

                {/* <TouchableOpacity
                  style={styles.trackPlayButton}
                  onPress={() => onPressTrack(item)}
                  activeOpacity={0.7}
                >
                  {isCurrent && isPlaying ? (
                    <WasilNewRecitersWhitePauseIcon />
                  ) : (
                    <WasilNewRecitersWhitePlayIcon />
                  )}
                </TouchableOpacity> */}
              </View>
            );
          }}
        />
      )}
{/* BOTTOM AUDIO PLAYER */}

      {showResume && (
        <View style={styles.audioContainer}>
          {/* CURRENT TRACK */}

          <View style={styles.nowPlayingRow}>
            <View style={styles.nowPlayingCopy}>
              <Text style={styles.nowPlayingLabel}>
                NOW PLAYING
              </Text>

              <Text
                numberOfLines={1}
                style={styles.nowPlayingTitle}
              >
                {currentSurah?.english ||
                  activeTrack.title ||
                  "Quran recitation"}
              </Text>
            </View>

            <Text style={styles.nowPlayingReciter}>
              Mishari Rashid al-Afasy
            </Text>
          </View>

          {/* PROGRESS BAR */}

          <View style={styles.progressArea}>
            <Pressable
              onPress={onProgressPress}
              onLayout={onProgressLayout}
              hitSlop={8}
            >
              <View
                style={styles.progressBarBackground}
              >
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      width: progressAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ["0%", "100%"],
                      }),
                    },
                  ]}
                />

                <Animated.View
                  style={[
                    styles.progressThumb,
                    {
                      left: progressAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [
                          0,
                          Math.max(
                            0,
                            progressBarWidth.current - 16
                          ),
                        ],
                      }),
                    },
                  ]}
                />
              </View>
            </Pressable>

            <View style={styles.timeRow}>
              <Text style={styles.timeText}>
                {formatTime(position)}
              </Text>

              <Text style={styles.timeText}>
                {formatTime(duration)}
              </Text>
            </View>
          </View>

          {/* AUDIO CONTROLS */}

          <View style={styles.controlRow}>
            <Pressable
              onPress={playPrevious}
              hitSlop={10}
            >
              <IslamicStoryPlayPreviousSVG />
            </Pressable>

            <Pressable
              onPress={rewind10}
              hitSlop={10}
            >
              <IslamicStoryPlayRewindSVG />
            </Pressable>

            <Pressable
              onPress={togglePlayPause}
              disabled={playerLoadingTracks}
              style={styles.mainControlButton}
            >
              {playerLoadingTracks ? (
                <ActivityIndicator
                  color={Colors.white}
                />
              ) : isPlaying ? (
                <IslamicStoryGPauseAudioSVG />
              ) : (
                <IslamicStoryGPlayAudioSVG />
              )}
            </Pressable>

            <Pressable
              onPress={forward10}
              hitSlop={10}
            >
              <IslamicStoryPlayForwardSVG />
            </Pressable>

            <Pressable
              onPress={playNext}
              hitSlop={10}
            >
              <IslamicStoryPlayNextSVG />
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

// ==================================================
// STYLES
// ==================================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.white,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "center",
    borderWidth: 1,
    borderColor: Colors.bordercolor,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
    width: "92%",
    marginTop: 14,
    marginBottom: 12,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    paddingVertical: Platform.OS === "ios" ? 8 : 4,
    color: Colors.secondary,
    fontFamily: "Poppins-Medium",
  },

  // RESUME CARD

  resumeCard: {
    width: "92%",
    alignSelf: "center",
    borderRadius: 18,
    backgroundColor: Colors.wasilgreenthemecolorsecond,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },

  resumeArtwork: {
 
    backgroundColor: Colors.wasilgreentext,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  artworkInitial: {
    fontSize: 25,
    fontWeight: "700",
    color: Colors.white,
  },

  resumeInfo: {
    flex: 1,
    minWidth: 0,
    justifyContent: "center",
  },

  resumeEyebrow: {
    fontSize: 12,
    color: Colors.white,
    fontFamily: "Poppins-Medium",
    marginBottom: 2,
  },

  resumeTitle: {
    fontSize: 16,
    color: Colors.white,
    fontFamily:
      Platform.OS === "ios"
        ? "Asul-Bold"
        : "AsulBold",
    fontWeight: "700",
  },

  resumeSubtitle: {
    fontSize: 10,
    color: Colors.white,
    marginTop: 3,
  },

  resumeProgressBg: {
    height: 4,
    borderRadius: 3,
    backgroundColor: Colors.wasilgreenthemecolor,
    overflow: "hidden",
    marginTop: 9,
    width: "95%",
  },

  resumeProgressFill: {
    height: 4,
    backgroundColor: Colors.wasilgreentext,
    borderRadius: 3,
  },

  resumeButton: {
    backgroundColor: Colors.wasilgreenthemecolor,
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 7,
  },

  resumeButtonIcon: {
    color: Colors.white,
    fontSize: 13,
    marginRight: 5,
  },

  resumeButtonText: {
    color: Colors.white,
    fontSize: 11,
    left:5,
    fontWeight: "600",
  },

  // PLAY ALL BUTTON

  playAllButton: {
    width: "92%",
    height: "8%",
    alignSelf: "center",
    backgroundColor: Colors.wasilgreenthemecolorsecond,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    overflow: "hidden",
  },

  disabledButton: {
    opacity: 0.7,
  },

  playAllIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },


  playAllCopy: {
    flex: 1,
  },

  playAllTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: "700",
    fontFamily:
      Platform.OS === "ios"
        ? "Asul-Bold"
        : "AsulBold",
  },

  playAllSubtitle: {
    color: Colors.white,
    fontSize: 10,
    marginTop: 2,
    width:250
  },

  waveform: {
    color: Colors.wasilgreenthemecolor,
    fontSize: 19,
    top:3,
    letterSpacing: 1,
    marginLeft: 5,
  },

  // SECTION TITLE

  sectionLabel: {
    width: "92%",
    alignSelf: "center",
    color: Colors.white,
    fontSize: 14,
    marginBottom: 2,
  },

  // SURAH ROW

  row: {
    flexDirection: "row",
    alignItems: "center",
    width: "92%",
    minHeight: 78,
    alignSelf: "center",
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 10,
    borderColor: Colors.wasilgreenborder,
    paddingVertical: 9,
    paddingHorizontal: 10,
    backgroundColor: Colors.wasilgreenthemecolorsecond,
  },

  numberWrap: {
    width: 48,
    marginRight: 10,
  },

  numberBadge: {
    width: 48,
    height: 52,
    borderTopLeftRadius: 17,
    borderBottomRightRadius: 17,
    backgroundColor: Colors.wasilgreenthemecolorfourth,
    alignItems: "center",
    justifyContent: "center",
  },

  numberText: {
    fontSize: 17,
    fontWeight: "600",
    color: Colors.white,
  },

  activeNumberText: {
    color: Colors.white,
  },

  left: {
    flex: 1.2,
    justifyContent: "center",
    minWidth: 0,
  },

  english: {
    fontSize: 16,
    color: Colors.white,
    fontFamily:
      Platform.OS === "ios"
        ? "Asul-Bold"
        : "AsulBold",
  },

  meaning: {
    fontSize: 11,
    color: Colors.white,
    marginTop: 2,
    fontFamily:
      Platform.OS === "ios"
        ? "Asul-Bold"
        : "AsulBold",
  },

  activeMeaning: {
    color: Colors.white,
  },

  middle: {
    flex: 1.2,
    justifyContent: "center",
    alignItems: "flex-end",
    minWidth: 0,
  },

  arabic: {
    fontSize: 32,
    color: Colors.white,
    textAlign: "right",
    fontFamily: "sura_names",
  },

  activeRow: {
    backgroundColor: Colors.wasilgreenthemecolorfifth,
    borderColor: Colors.wasilgreenborder,
  },

  activeText: {
    color: Colors.white,
  },

  activeArabic: {
    color: Colors.white,
  },

  trackPlayButton: {
    width: 38,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 5,
  },

  // EMPTY STATE

  emptyState: {
    alignItems: "center",
    paddingTop: 40,
  },

  noMatch: {
    fontSize: 15,
    color: Colors.white,
    fontFamily: "Poppins-Light",
  },

  // BOTTOM AUDIO PLAYER

  audioContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: Platform.OS === "ios" ? 26 : 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: 1,
    borderColor: "#EEEAF4",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 12,
  },

  nowPlayingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },

  nowPlayingCopy: {
    flex: 1,
    marginRight: 10,
  },

  nowPlayingLabel: {
    color: Colors.wasilgreentext,
    fontSize: 9,
    letterSpacing: 1,
    fontWeight: "700",
    marginBottom: 3,
  },

  nowPlayingTitle: {
    color: "#26212D",
    fontSize: 15,
    fontWeight: "700",
  },

  nowPlayingReciter: {
    color: Colors.wasilgreentext,
    fontSize: 9,
    maxWidth: 115,
    textAlign: "right",
  },

  progressArea: {
    paddingHorizontal: 4,
  },

  progressBarBackground: {
    height: 4,
    backgroundColor: Colors.wasilgreenthemecolor,
    borderRadius: 3,
    overflow: "visible",
  },

  progressFill: {
    height: 4,
    backgroundColor: Colors.wasilgreenborder,
    borderRadius: 3,
  },

  progressThumb: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.wasilgreentext,
    top: -4,
  },

  timeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },

  timeText: {
    fontSize: 10,
    color: Colors.wasilgreentext,
  },

  controlRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginTop: 13,
  },

  mainControlButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.wasilgreenthemecolor,
    alignItems: "center",
    justifyContent: "center",
  },
});