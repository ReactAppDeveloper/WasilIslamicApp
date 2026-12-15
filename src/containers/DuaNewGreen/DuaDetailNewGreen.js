import React from 'react';
import {
  View,
  Text,
  Animated,
  Dimensions,
  StyleSheet,
  Platform,
  StatusBar,
} from 'react-native';

import axios from 'axios';

import BaseScreenClassGreen from './BaseScreenClassGreen';
import MovieCardNewGreen from './MovieCardNewGreen';

import useStore from '../../store';
import { Colors } from '../../theme';
import {setStorageItem} from '../Quran/mmkvStorage/storeData';

const { width } = Dimensions.get('window');

const CARD_WIDTH = width * 0.88;
const CARD_SPACING = 12;
const SNAP_INTERVAL = CARD_WIDTH + CARD_SPACING;

class DuaDetailNewGreen extends BaseScreenClassGreen {
  constructor(props) {
    super(props);

    const store = useStore.getState();

    this.scrollX = new Animated.Value(0);
   this.restoreTimeout = null;

    this.state = {
      data: [],
      favourites: store.favourites,
      isLoading: true,
      error: null,
      currentIndex: 0,
    };
  }

    async componentDidMount() {
    const {
      duacategoryid,
      selectedIndex = 0,
      fromqc,
    } = this.props.route.params || {};

    try {
      const res = await axios.get(
        `https://islamicapp.vercel.app/api/duaversebycategory?duacategoryId=${duacategoryid}`,
      );

      const data = Array.isArray(res.data) ? res.data : [];

      // Restore saved Dua index when coming from Continue Dua.
      let initialIndex = Number(selectedIndex) || 0;

      if (fromqc === 'duacontinue') {
        const savedData = useStore.getState();

        // The saved progress is managed through MMKV.
        // selectedIndex is passed by QuranCompletionCardWhite.
        initialIndex = Number(selectedIndex) || 0;
      }

      initialIndex = Math.max(
        0,
        Math.min(initialIndex, Math.max(data.length - 1, 0)),
      );

      this.setState(
        {
          data,
          currentIndex: initialIndex,
          isLoading: false,
        },
        () => {
          if (!data.length) return;

          this.restoreTimeout = setTimeout(() => {
            if (!this.flatListRef) return;

            const offset = initialIndex * SNAP_INTERVAL;

            this.flatListRef.scrollToOffset({
              offset,
              animated: false,
            });

            this.scrollX.setValue(offset);

            this.saveDuaProgress(initialIndex, data);
          }, 300);
        },
      );
    } catch (e) {
      console.log('DUA API ERROR:', e);

      this.setState({
        error: e,
        isLoading: false,
      });
    }

    this.unsubscribe = useStore.subscribe(state => {
      this.setState({
        favourites: state.favourites,
      });
    });
  }

  componentWillUnmount() {
    if (this.restoreTimeout) {
      clearTimeout(this.restoreTimeout);
    }

    this.unsubscribe && this.unsubscribe();
  }

  // Save current Dua progress
saveDuaProgress = (index, data = this.state.data) => {
  const {
    duacategoryid,
    duacategorytitle,
  } = this.props.route.params || {};

  const currentDua = data[index];

  if (!currentDua || !duacategoryid) return;

  const lastReadDua = {
    duacategoryid,
    duacategorytitle: duacategorytitle || '',
    duaId: currentDua._id,
    duaIndex: index,
    totalDuas: data.length,
  };

  setStorageItem('lastReadDua', lastReadDua);
};
  renderContent() {
    return (
      <View style={styles.container}>
        <StatusBar backgroundColor={Colors.wasilgreenthemecolor} />

        <Animated.FlatList
          ref={ref => {
            this.flatListRef = ref;
          }}
          data={this.state.data}
          horizontal
          pagingEnabled={false}
          disableIntervalMomentum={true}
          removeClippedSubviews={false}
          showsHorizontalScrollIndicator={false}
          snapToInterval={SNAP_INTERVAL}
          decelerationRate={0.98}
          snapToAlignment="start"
          bounces={false}
          keyExtractor={(item, index) =>
            item._id || String(index)
          }
          contentContainerStyle={{
            paddingLeft: 20,
            paddingRight: width - CARD_WIDTH - 20,
          }}
          scrollEventThrottle={16}
          onScroll={Animated.event(
            [
              {
                nativeEvent: {
                  contentOffset: {
                    x: this.scrollX,
                  },
                },
              },
            ],
            {
              useNativeDriver: false,
            },
          )}
          onMomentumScrollEnd={event => {
            const index = Math.round(
              event.nativeEvent.contentOffset.x / SNAP_INTERVAL,
            );
            const safeIndex = Math.max(
              0,
              Math.min(index, this.state.data.length - 1),
            );

            this.setState({
              currentIndex: safeIndex,
            });
            this.saveDuaProgress(safeIndex);
          }}
          renderItem={({ item, index }) => (
            <MovieCardNewGreen
              movie={item}
              favourites={this.state.favourites}
              index={index}
              scrollX={this.scrollX}
              cardWidth={CARD_WIDTH}
              spacing={CARD_SPACING}
            />
          )}
        />

        {this.state.data.length > 0 && (
          <View style={styles.pagination}>
            <Text style={styles.paginationText}>
              {this.state.currentIndex + 1}/
              {this.state.data.length}
            </Text>
          </View>
        )}
      </View>
    );
  }

  render() {
    return super.render({
      isLoading: this.state.isLoading,
      error: this.state.error,
    });
  }
}

export default DuaDetailNewGreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.wasilgreenthemecolor,
    paddingTop: 20,
  },

  heading: {
    fontSize: 30,
    textAlign: 'center',
    color: Colors.wasilnewthemecolorsecond,
    marginTop: 15,
    marginBottom: 20,
    fontFamily:
      Platform.OS === 'ios'
        ? 'NunitoSans-Bold'
        : 'NunitoSansBold',
  },

  pagination: {
    alignSelf: 'center',
    marginBottom: 18,
    marginTop: 10,
    backgroundColor: '#F3F3F3',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 6,
  },

  paginationText: {
    color: Colors.wasilgreenthemecolorfourth,
    fontSize: 16,

    fontFamily:
      Platform.OS === 'ios'
        ? 'NunitoSans-Bold'
        : 'NunitoSansBold',
  },
});