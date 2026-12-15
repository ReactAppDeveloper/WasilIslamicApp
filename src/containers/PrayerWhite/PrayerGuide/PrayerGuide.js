
import React, { Component } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  StyleSheet,Platform
} from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';

import {
  WasilNewPrayerWDWPSvg,
  WasilNewPrayerHTPWSvg,
  WasilNewPrayerHTPSSvg,
  WasilNewPrayerPWVSvg,
  WasilNewPrayerSWOPSvg
} from '../../../assets/icons';

const HERO_IMAGE = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1793868324/prayertimes/Group_37024_y27mz1.png',
};
class PrayerGuide extends Component {

  prayerItems = [
    {
      id: 1,
      title: 'Why Do We Pray?',
      subtitle: 'The importance and purpose of Salah.',
      icon: WasilNewPrayerWDWPSvg,
      backgroundColor: '#DDF9E5',
      route: 'WhyDoWePray',
    },
    {
      id: 2,
      title: 'How to Perform Wudhu?',
      subtitle: 'Step-by-step guide with images.',
      icon: WasilNewPrayerHTPWSvg,
      backgroundColor: '#DCEEFF',
      route: 'StepWudhuGuide',
    },
    {
      id: 3,
      title: 'How to Pray (Salah)',
      subtitle: 'Learn the positions and recitations.',
      icon: WasilNewPrayerHTPSSvg,
      backgroundColor: '#E6D9FF',
      route: 'SalahGuide',
    },
    {
      id: 4,
      title: 'Start with One Prayer',
      subtitle: 'Begin with Fajr and build from there.',
      icon: WasilNewPrayerSWOPSvg,
      backgroundColor: '#FFF4CF',
      route: 'StartWithPrayer',
    },
  ];

  onPressItem = (item) => {
    // Connect these routes to your actual navigation screens
    this.props.navigation.navigate(item.route);
  };

  renderPrayerCard = (item) => {
    const Icon = item.icon;

    return (
      <TouchableOpacity
        key={item.id}
        activeOpacity={0.8}
        style={styles.card}
        onPress={() => this.onPressItem(item)}
      >
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: item.backgroundColor },
          ]}
        >
          <Icon
          />
        </View>

        <View style={styles.cardTextContainer}>
          <Text style={styles.cardTitle}>
            {item.title}
          </Text>

          <Text style={styles.cardSubtitle}>
            {item.subtitle}
          </Text>
        </View>

        <Text style={styles.arrow}>
          ›
        </Text>
      </TouchableOpacity>
    );
  };

  render() {
    return (
     
        <View style={styles.container}>
 <StatusBar
          backgroundColor="#F0ECFF"
        />
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={styles.scrollContent}
          >

            {/* Hero Image */}
            <View style={styles.heroContainer}>
              <ImageBackground
                source={HERO_IMAGE}
                style={styles.heroImage}
                resizeMode="cover"
              />

            </View>

            {/* Heading */}
            <View style={styles.headingContainer}>
              <Text style={styles.mainTitle}>
                Learn How to Pray
              </Text>

              <Text style={styles.description}>
                Start with the basics of Salah and
                {'\n'}
                learn one prayer at a time.
              </Text>
            </View>

            {/* Prayer Guide Options */}
            <View style={styles.cardsContainer}>
              {this.prayerItems.map(this.renderPrayerCard)}
            </View>

          </ScrollView>
        </View>
    
    );
  }
}

export default PrayerGuide;


// ================= STYLES =================

const styles = StyleSheet.create({



  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  // Header

  header: {
    height: verticalScale(65),
    backgroundColor: '#F8F6FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(16),
    borderBottomWidth: 1,
    borderBottomColor: '#E7E4EA',
  },

  backButton: {
    width: moderateScale(45),
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  backArrow: {
    fontSize: moderateScale(43),
    color: '#222222',
    fontWeight: '300',
    lineHeight: moderateScale(48),
  },

  headerTitle: {
    fontSize: moderateScale(23),
    fontWeight: 'bold',
    color: '#222222',
    fontFamily: 'serif',
  },

  headerRight: {
    width: moderateScale(45),
  },

  // ScrollView

  scrollContent: {
    paddingBottom: verticalScale(35),
  },

  // Hero

  heroContainer: {
    width: '100%',
    height: verticalScale(260),
    position: 'relative',
    marginBottom: verticalScale(35),
  },

  heroImage: {
    width: '100%',
    height: '100%',
  },

  logoContainer: {
    position: 'absolute',
    bottom: verticalScale(-26),
    alignSelf: 'center',
    width: moderateScale(122),
    height: moderateScale(122),
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Heading

  headingContainer: {
    alignItems: 'center',
    paddingHorizontal: moderateScale(10),
    marginTop: verticalScale(-30),
    marginBottom: verticalScale(16),
  },

  mainTitle: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    color: '#242424',
   fontFamily: Platform.OS === 'ios' ? "Asul-Bold" : "AsulBold",
    textAlign: 'center',
  },

  description: {
    fontSize: moderateScale(12),
    color: '#484848',
    textAlign: 'center',
    lineHeight: moderateScale(16),
    marginTop: verticalScale(5),
    fontWeight: '400',
  },

  // Cards

  cardsContainer: {
    paddingHorizontal: moderateScale(15),
    gap: verticalScale(10),
  },

  card: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: moderateScale(12),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: moderateScale(13),
    paddingVertical: verticalScale(6),
    backgroundColor: '#FFFFFF',
  },

  iconContainer: {
    width: moderateScale(55),
    height: moderateScale(55),
    borderRadius: moderateScale(40),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(12),
  },

  cardTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  cardTitle: {
    fontSize: moderateScale(16),
    color: '#222222',
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios' ? "Asul-Bold" : "AsulBold"
  },

  cardSubtitle: {
    fontSize: moderateScale(12),
    color: '#776985',
    marginTop: verticalScale(3),
  },

  arrow: {
    fontSize: moderateScale(32),
    color: '#777777',
    fontWeight: '300',
    marginLeft: moderateScale(5),
  },

});
