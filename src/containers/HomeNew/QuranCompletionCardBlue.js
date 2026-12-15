import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {useFocusEffect, useNavigation} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import {
  WasilNewContinueReadingBIcon,
  WasilNewContinueListenBIcon,
  WasilNewContinueDuaBIcon
} from '../../assets/icons';
import {Colors} from '../../theme';
import {getStorageItem} from '../Quran/mmkvStorage/storeData';
const QuranCompletionCardBlue = () => {
  const [lastReadSurah, setLastReadSurah] = useState(null);
  const [lastListening, setLastListening] = useState(null);
  const [lastReadDua, setLastReadDua] = useState(null);
  const navigation = useNavigation();

  useFocusEffect(
  React.useCallback(() => {
    // Continue Reading
    const readData = getStorageItem('lastReadSurah');
    try {
      const parsed =
        typeof readData === 'string'
          ? JSON.parse(readData)
          : readData;

      if (parsed?.id) {
        setLastReadSurah(parsed);
      } else {
        setLastReadSurah(null);
      }
    } catch {
      setLastReadSurah(null);
    }
    // Continue Listening
   const playData = getStorageItem('lastListening');

try {
  const parsed =
    typeof playData === 'string'
      ? JSON.parse(playData)
      : playData;

  if (
    parsed?.SurahItem &&
    (parsed?.AyahItem || parsed?.completed)
  ) {
    setLastListening(parsed);
  } else {
    setLastListening(null);
  }
} catch {
  setLastListening(null);
  }
  
        // Continue Dua
        const duaData = getStorageItem('lastReadDua');
  
        try {
          const parsed =
            typeof duaData === 'string'
              ? JSON.parse(duaData)
              : duaData;
  
          if (
            parsed?.duacategoryid &&
            Number.isInteger(Number(parsed?.duaIndex)) &&
            Number(parsed?.duaIndex) >= 0
          ) {
            setLastReadDua(parsed);
          } else {
            setLastReadDua(null);
          }
        } catch {
          setLastReadDua(null);
}
  }, []),
);
 // Continue Reading
  const openSurah = () => {
    if (!lastReadSurah) return;

    navigation.navigate('SurahDetailPage', {
      selectedSurahItems: lastReadSurah,
      surahNumber: lastReadSurah.id,
      fromqc: 'qurancompletion',
      headersurahname: lastReadSurah.transliteratedName,
      lastReadVerseNumber: Number(
        lastReadSurah?.verseNumber || 1,
      ),
    });
  };

  // Continue Listening
  const openListening = () => {
    if (!lastListening) return;

    navigation.navigate('SurahDetailPage', {
      selectedSurahItems: lastListening.SurahItem,

      selectedAyahItems: lastListening.completed
        ? null
        : lastListening.AyahItem,

      ayahIdFromBookmark: lastListening.completed
        ? null
        : lastListening.AyahItem.id,

      continuePlaying: !lastListening.completed,
      fromqc: 'qurancompletion',
      surahNumber: lastListening.SurahItem.id,
      headersurahname:
        lastListening.SurahItem.transliteratedName,
    });
  };

 // Continue Dua
const openDua = () => {
  if (!lastReadDua?.duacategoryid) return;

  navigation.navigate('DuaDetailNew', {
    duacategoryid: lastReadDua.duacategoryid,
    selectedIndex: Number(lastReadDua.duaIndex || 0),
    duacategorytitle: lastReadDua.duacategorytitle || '',
    name: lastReadDua.duacategorytitle || '',
    fromqc: 'duacontinue',
  });
};

  // Reading progress
  const getReadingProgress = () => {
    const total = Number(lastReadSurah?.versesCount || 0);
    const current = Number(lastReadSurah?.verseNumber || 0);

    if (!total || !current) return 0;

    return Math.min(
      100,
      Math.round((current / total) * 100),
    );
  };

  // Listening progress
  const getListeningProgress = () => {
    if (!lastListening) return 0;
    if (lastListening.completed) return 100;

    const total = Number(
      lastListening?.SurahItem?.versesCount || 0,
    );

    const current = Number(
      lastListening?.AyahItem?.verseNumber ||
      lastListening?.AyahItem?.verseKey?.split(':')?.[1] ||
      0,
    );

    if (!total || !current) return 0;

    return Math.min(
      100,
      Math.round((current / total) * 100),
    );
  };

  // Dua progress
  const getDuaProgress = () => {
    if (!lastReadDua) return 0;

    const total = Number(lastReadDua.totalDuas || 0);
    const current = Number(lastReadDua.duaIndex || 0) + 1;

    if (!total) return 0;

    return Math.min(
      100,
      Math.round((current / total) * 100),
    );
  };

// Reusable Card
const Card = ({
  icon,
  children,
  disabled,
  onPress,
  progress,
}) => (
  <TouchableOpacity
    activeOpacity={0.85}
    disabled={disabled}
    style={[styles.wrapper, disabled && styles.disabled]}
    onPress={onPress}>
    <LinearGradient
      colors={['#281658', '#281658']}
      style={styles.card}>
        <View style={styles.iconContainer}>
          {icon}
          </View>

        <View style={styles.textContainer}>
          {children}

          {!disabled && (
                           <View style={styles.progressBar}>
                             <View
                               style={[
                                 styles.progressFill,
                                 {width: `${progress}%`},
                               ]}
                             />
                           </View>
                         )}
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

  return (
     <View style={styles.container}>
       {/* Continue Reading */}
       <Card
  icon={<WasilNewContinueReadingBIcon />}
  disabled={!lastReadSurah}
  progress={getReadingProgress()}
  onPress={openSurah}>
  <Text style={styles.smallText1}>
    Continue Reading
  </Text>

  <Text style={styles.smallText}>
    {lastReadSurah
      ? `Last read ${lastReadSurah.transliteratedName}`
      : 'No Recent Surah'}
  </Text>
</Card>
 
      <Card
  icon={<WasilNewContinueListenBIcon />}
  disabled={!lastListening}
  progress={getListeningProgress()}
  onPress={openListening}>

  <Text style={styles.smallText1}>
    Continue Listening
  </Text>

  <Text style={styles.smallText}>
    {lastListening
              ? lastListening.completed
                ? `Last listened ${lastListening.SurahItem.transliteratedName}`
                : lastListening.SurahItem.transliteratedName
              : 'No Recent Surah'}
              </Text>
                      </Card>
                
                     {/* Continue Dua */}
                <Card
                  icon={<WasilNewContinueDuaBIcon />}
                  disabled={!lastReadDua}
                  progress={getDuaProgress()}
                  onPress={openDua}>
                  <Text style={styles.smallText2}>
                    Continue Dua
                  </Text>
                
                  <Text style={styles.smallText}>
                    {lastReadDua
                      ? lastReadDua.duacategorytitle || 'Resume Dua'
                      : 'No Recent Dua'}
                  </Text>
                </Card>
     </View>
   );
};

export default QuranCompletionCardBlue;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 8,
    marginTop: Platform.OS === 'ios' ? 5 : 10,
  },

  wrapper: {
    width: '31.5%',
    marginBottom: 10,
  },

  disabled: {
    opacity: 0.5,
  },

  card: {
    width: '100%',
    height: 110,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    backgroundColor: Colors.primary,
  },

  iconContainer: {
    width: 36,
    height: 26,
    borderRadius: 29,
    backgroundColor: Colors.wasilnewthemecolorsecond,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  textContainer: {
    width: '100%',
    flex: 1,
    justifyContent: 'flex-start',
  },

   smallText1: {
    color: Colors.white,
    fontSize: 10,
     fontFamily: 'NunitoSans-Bold',
   },
    smallText2: {
    color: Colors.white,
    fontSize: 10,
    fontFamily: 'NunitoSans-Bold',
  },

  smallText: {
    color: Colors.white,
    fontSize: 9,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
        marginTop: 3,
        width:100
  },

  progressBar: {
    height: 4,
    width: '100%',
    backgroundColor: Colors.intermediate,
    borderRadius: 4,
    marginTop: 12,
    overflow: 'hidden',
  },

  progressFill: {
    height: 4,
    backgroundColor: Colors.white,
    borderRadius: 4,
  },
});