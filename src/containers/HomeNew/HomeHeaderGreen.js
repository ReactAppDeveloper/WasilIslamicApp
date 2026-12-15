
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  Platform,
  TouchableOpacity,
  Animated,
  Easing,
  PermissionsAndroid,
} from 'react-native';

import { Colors } from '../../theme';

import {
  WasilBlueGHomeLocation,
} from '../../assets/icons';

import Geolocation from 'react-native-geolocation-service';
import moment from 'moment';
import Svg, { Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const HomeBannerimage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1786451285/homebannergreentheme.png',
};

const DEFAULT_COUNTDOWN = '--:--:--';

export default class HomeHeaderGreen extends React.PureComponent {
  progress = new Animated.Value(0);
  pulse = new Animated.Value(1);
  glow = new Animated.Value(0);
  totalSeconds = 0;
  interval = null;
  watchID = null;
  isMounted = false;

  state = {
    countdown: DEFAULT_COUNTDOWN,
    locationStatus: '',
    latitude: '24.860735',
    longitude: '67.115903',
  };

  // -----------------------------------------------
  // COMPONENT DID MOUNT
  // -----------------------------------------------

  componentDidMount() {
    this.isMounted = true;
    this.startCountdown();
    this.startPulse();
    this.startGlow();
  }

  // -----------------------------------------------
  // COMPONENT DID UPDATE
  // -----------------------------------------------

  componentDidUpdate(prevProps) {
    if (
      prevProps.nextPrayerTime !==
      this.props.nextPrayerTime
    ) {
      this.startCountdown();
    }
  }

  // -----------------------------------------------
  // COMPONENT WILL UNMOUNT
  // -----------------------------------------------

  componentWillUnmount() {
    this.isMounted = false;

    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }

    if (this.watchID !== null) {
      Geolocation.clearWatch(this.watchID);
      this.watchID = null;
    }

    this.progress.stopAnimation();
    this.pulse.stopAnimation();
    this.glow.stopAnimation();

    if (this.pulseAnimation) {
      this.pulseAnimation.stop();
    }

    if (this.glowAnimation) {
      this.glowAnimation.stop();
    }

    Geolocation.stopObserving();
  }

  // -----------------------------------------------
  // START PULSE ANIMATION
  // -----------------------------------------------

  startPulse = () => {
    this.pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(this.pulse, {
          toValue: 1.08,
          duration: 800,
          useNativeDriver: true,
        }),

        Animated.timing(this.pulse, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );

    this.pulseAnimation.start();
  };

  // -----------------------------------------------
  // START GLOW ANIMATION
  // -----------------------------------------------

  startGlow = () => {
    this.glowAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(this.glow, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: false,
        }),

        Animated.timing(this.glow, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: false,
        }),
      ]),
    );

    this.glowAnimation.start();
  };

  // -----------------------------------------------
  // VALIDATE PRAYER TIME
  // -----------------------------------------------

  getValidPrayerTime = () => {
    const time = this.props.nextPrayerTime;

    if (!time || typeof time !== 'string') {
      return null;
    }

    // Supports:
    // 05:30
    // 05:30:00
    // 05:30 (PKT)

    const match = time.trim().match(
      /^(\d{1,2}):(\d{2})(?::\d{2})?$/
    );

    if (!match) {
      return null;
    }

    const hour = Number(match[1]);
    const minute = Number(match[2]);

    if (
      !Number.isInteger(hour) ||
      !Number.isInteger(minute) ||
      hour < 0 ||
      hour > 23 ||
      minute < 0 ||
      minute > 59
    ) {
      return null;
    }

    return {
      hour,
      minute,
    };
  };

  // -----------------------------------------------
  // START COUNTDOWN
  // -----------------------------------------------

startCountdown = () => {
  if (this.interval) {
    clearInterval(this.interval);
    this.interval = null;
  }

  const time = this.props.nextPrayerTime;

  if (!time || typeof time !== 'string') {
    this.setState({ countdown: '--:--:--' });
    return;
  }

  // Handles "05:30", "05:30 (PKT)" and "05:30:00"
  const match = time.trim().match(/^(\d{1,2}):(\d{2})/);

  if (!match) {
    console.log('Invalid nextPrayerTime:', time);
    this.setState({ countdown: '--:--:--' });
    return;
  }

  const hour = Number(match[1]);
  const minute = Number(match[2]);

  if (
    hour < 0 || hour > 23 ||
    minute < 0 || minute > 59
  ) {
    this.setState({ countdown: '--:--:--' });
    return;
  }

  let target = moment()
    .startOf('day')
    .add(hour, 'hours')
    .add(minute, 'minutes');

  // If today's prayer time has passed, use tomorrow.
  if (target.isSameOrBefore(moment())) {
    target.add(1, 'day');
  }

  const updateCountdown = () => {
    const remaining = Math.max(
      0,
      Math.floor(target.diff(moment()) / 1000)
    );

    const hours = Math.floor(remaining / 3600);
    const minutes = Math.floor((remaining % 3600) / 60);
    const seconds = remaining % 60;

    this.setState({
      countdown:
        `${String(hours).padStart(2, '0')}:` +
        `${String(minutes).padStart(2, '0')}:` +
        `${String(seconds).padStart(2, '0')}`,
    });

    if (remaining <= 0 && this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  };

  updateCountdown();

  this.interval = setInterval(updateCountdown, 1000);
};

  // -----------------------------------------------
  // FORMAT TIME 12 HOUR
  // -----------------------------------------------

  formatTime12Hour = (time24) => {
    if (!time24 || typeof time24 !== 'string') {
      return '--:--';
    }

    const match = time24.trim().match(
      /^(\d{1,2}):(\d{2})/
    );

    if (!match) {
      return '--:--';
    }

   let hour = parseInt(match[1], 10);
    const minute = match[2];

    if (
      !Number.isInteger(hour) ||
      hour < 0 ||
      hour > 23
    ) {
      return '--:--';
    }

    const ampm = hour >= 12 ? 'PM' : 'AM';

    hour = hour % 12;

    if (hour === 0) {
      hour = 12;
    }

    return `${hour}:${minute} ${ampm}`;
  };

  // -----------------------------------------------
  // GET ONE TIME LOCATION
  // -----------------------------------------------

  getOneTimeLocation = () => {
    this.setState({
      locationStatus: 'Getting Location...',
    });

    Geolocation.getCurrentPosition(
      (position) => {
        this.setState({
          locationStatus: 'You are Here',
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString(),
        });

        console.log(
          'Current Location:',
          position.coords.latitude,
          position.coords.longitude
        );
      },
      (error) => {
        this.setState({
          locationStatus: error.message,
        });
      },
      {
        enableHighAccuracy: false,
        timeout: 30000,
        maximumAge: 1000,
      }
    );
  };

  // -----------------------------------------------
  // SUBSCRIBE LOCATION
  // -----------------------------------------------

  subscribeLocationLocation = () => {
    this.watchID = Geolocation.watchPosition(
      (position) => {
        this.setState({
          locationStatus: 'You are Here',
          latitude: position.coords.latitude.toString(),
          longitude: position.coords.longitude.toString(),
        });

        console.log(
          'Updated Location:',
          position.coords.latitude,
          position.coords.longitude
        );
      },
      (error) => {
        this.setState({
          locationStatus: error.message,
        });
      },
      {
        enableHighAccuracy: false,
        maximumAge: 1000,
      }
    );
  };

  // -----------------------------------------------
  // REQUEST LOCATION PERMISSION
  // -----------------------------------------------

  requestLocationPermission = async () => {
    if (Platform.OS === 'ios') {
      this.getOneTimeLocation();
      this.subscribeLocationLocation();
    } else {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Access Required',
            message: 'This App needs to access your location.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );

        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          this.getOneTimeLocation();
          this.subscribeLocationLocation();
        } else {
          this.setState({
            locationStatus: 'Permission Denied',
            latitude: '24.860735',
            longitude: '67.115903',
          });
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  // -----------------------------------------------
  // RENDER
  // -----------------------------------------------

  render() {
    const {
      hijriDate,
      gregorianDate,
      address,
      navigation,
    } = this.props;

    const {
      countdown,
    } = this.state;

    const radius = 40;
    const circumference = 2 * Math.PI * radius;

    const glowOpacity = this.glow.interpolate({
      inputRange: [0, 1],
      outputRange: [0.2, 0.7],
    });
    const safeAddress =
      typeof address === 'string' &&
      address.trim().length > 0
        ? address
        : 'Location unavailable';


    return (
      <ImageBackground
        source={HomeBannerimage}
        imageStyle={{
          resizeMode: 'contain',
        }}
        style={styles.header}
      >

        {/* PRAYER COUNTDOWN */}

        <Animated.View
          style={[
            styles.timerContainer,
            {
              transform: [
                {
                  scale: this.pulse,
                },
              ],
            },
          ]}
        >

          <Animated.View
            style={[
              styles.glowRing,
              {
                opacity: glowOpacity,
              },
            ]}
          />

          <Svg
            width={110}
            height={110}
          >

            <Circle
              stroke="#ffffff25"
              cx="55"
              cy="55"
              r={radius}
              strokeWidth="6"
              fill="none"
            />

            <AnimatedCircle
              stroke="#EBC67D"
              cx="55"
              cy="55"
              r={radius}
              strokeWidth="6"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={this.progress.interpolate({
                inputRange: [0, 1],
                outputRange: [
                  circumference,
                  0,
                ],
              })}
              strokeLinecap="round"
              rotation="-90"
              origin="55, 55"
            />

          </Svg>

          <View style={styles.timerOverlay}>
            <Text style={styles.timerLabel}>
              Time
            </Text>

            <Text style={styles.timerText}>
              {countdown}
            </Text>

            <Text style={styles.timerLabel}>
              LEFT
            </Text>
          </View>

        </Animated.View>

        {/* LOCATION */}

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={this.requestLocationPermission}
        >
          <View style={styles.locationBox}>
            <WasilBlueGHomeLocation />

            <Text
              style={styles.locationText}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              {safeAddress}
            </Text>
          </View>
        </TouchableOpacity>

        {/* DATES */}

        <Text style={styles.hijri}>
          {hijriDate || ''}
        </Text>

        <Text style={styles.gregorian}>
          {gregorianDate || ''}
        </Text>

        {/* CURRENT PRAYER */}

        <Text style={styles.nextPrayer}>
          Now: {this.props.currentPrayer || '--'}
        </Text>

        <Text style={styles.nextPrayerTime}>
          {this.formatTime12Hour(
            this.props.currentTime
          )}
        </Text>

        {/* UPCOMING PRAYER */}

        <Text style={styles.nextPrayer1}>
           Next: {this.props.nextPrayer || '--'}
          {this.props.nextPrayerTime
            ? ` at ${this.formatTime12Hour(
                this.props.nextPrayerTime
              )}`
            : ''}
        </Text>

        {/* PRAYER GUIDE */}

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => navigation.navigate('PrayerGuideNew')}
        >
          <View style={styles.locationBox1}>
            <Text
              style={styles.locationText1}
              numberOfLines={1}
            >
              View All Prayer Times
            </Text>
          </View>
        </TouchableOpacity>

      </ImageBackground>
    );
  }
}

// -----------------------------------------------
// STYLES - ORIGINAL GREEN THEME PRESERVED
// -----------------------------------------------

const styles = StyleSheet.create({
  header: {
    top: 20,
    height: 185,
    paddingLeft: 15,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  timerContainer: {
    top: Platform.OS === 'ios' ? 30 : 30,
    left: Platform.OS === 'ios' ? 160 : 140,
    alignItems: 'center',
    position: 'absolute',
    justifyContent: 'center',
  },

  timerOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  timerText: {
    color: Colors.white,
    fontSize: 12,
    fontFamily: 'NunitoSans-Bold',
  },

  timerLabel: {
    color: Colors.white,
    fontSize: 10,
  },

  locationBox: {
  flexDirection: 'row',
  alignItems: 'center',
  alignSelf: 'flex-start',
    marginTop: Platform.OS === 'ios' ? 15 : 15,
    paddingHorizontal: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.wasilgreenthemecolor,
    backgroundColor: Colors.wasilgreenthemecolorsixth,
    left: 15,
  },

  locationText: {
    fontSize: 14,
    marginLeft: 3,
    color: Colors.black,
    bottom: 0.2,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
    textAlign: 'left',
  },

  locationBox1: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Platform.OS === 'ios' ? 7 : 10,
    borderRadius: 7,
    borderWidth: 1,
    width: 100,
    height: 20,
    borderColor: Colors.wasilgreenthemecolor,
    backgroundColor: Colors.wasilgreenthemecolor,
    left: 15,
  },

  locationText1: {
    fontSize: 8,
    color: Colors.white,
    flex: 1,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
    textAlign: 'center',
  },

  hijri: {
    fontSize: 13,
    marginTop: 10,
    left: 17,
    color: Colors.white,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  gregorian: {
    fontSize: 9,
    marginTop: 3,
    left: 17,
    color: Colors.white,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  nextPrayer: {
    marginTop: 4,
    left: 17,
    color: Colors.white,
    fontSize: 12,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  nextPrayer1: {
    marginTop: 2,
    left: 17,
    color: Colors.white,
    fontSize: 10,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  nextPrayerTime: {
    fontSize: 22,
    color: Colors.wasilgreenthemecolorsixth,
    marginTop: 3,
    left: 17,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  glowRing: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 60,
    backgroundColor: Colors.wasilgreenthemecolor,
    shadowColor: Colors.wasilgreenthemecolorsecond,
    shadowOpacity: 0.8,
    shadowRadius: 20,
    elevation: 10,
  },
});
