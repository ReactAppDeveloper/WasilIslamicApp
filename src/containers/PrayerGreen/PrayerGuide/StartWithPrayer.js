
import React, { Component } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from 'react-native';

import {
  moderateScale,
  verticalScale,
} from 'react-native-size-matters';

import {
  WasilCheckIconGSvg,
} from '../../../assets/icons';
import { Colors } from '../../../theme';

const HERO_IMAGE = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1794401857/prayertimes/Group_37033_yvgiae.png',
};

class StartWithPrayer extends Component {

  render() {
    const benefits = [
      'It is the beginning of your day with Allah.',
      'Angels witness the Fajr prayer.',
      'It brings barakah to your entire day.',
      'Small steps lead to consistent worship.',
    ];

    const steps = [
      {
        title: "Learn Fajr (2 Rak'ah)",
        description: "It's short and easy to learn.",
      },
      {
        title: 'Pray at the Right Time',
        description: 'Fajr time starts before sunrise.',
      },
      {
        title: 'Be Consistent',
        description: 'Try to pray every day.',
      },
      {
        title: 'Then Add the Next',
        description: 'Move to Zuhr when ready.',
      },
    ];

    return (
      <View style={styles.container}>

        <StatusBar
          backgroundColor="#F0ECFF"
          barStyle="dark-content"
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

          {/* Main Heading */}
          <View style={styles.headingContainer}>

            <Text style={styles.mainTitle}>
              Start with One Prayer
            </Text>

            <Text style={styles.description}>
              Watch and follow along.
            </Text>

          </View>

          {/* Why Start with Fajr Card */}
          <View style={styles.card}>

            <Text style={styles.cardHeading}>
              Why Start with Fajr?
            </Text>

            <View style={styles.benefitsList}>

              {benefits.map((item, index) => (
                <View
                  key={index}
                  style={styles.benefitItem}
                >

                  <View style={styles.checkIcon}>
                    <WasilCheckIconGSvg
                      width={moderateScale(19)}
                      height={moderateScale(19)}
                    />
                  </View>

                  <Text style={styles.benefitText}>
                    {item}
                  </Text>

                </View>
              ))}

            </View>

          </View>

          {/* How to Start Card */}
          <View style={styles.card}>

            <Text style={styles.cardHeading}>
              How to Start
            </Text>

            <View style={styles.stepsList}>

              {steps.map((item, index) => (
                <View key={index}>

                  <View style={styles.stepItem}>

                    {/* Number Circle */}
                    <View style={styles.stepNumber}>
                      <Text style={styles.stepNumberText}>
                        {index + 1}
                      </Text>
                    </View>

                    {/* Step Text */}
                    <View style={styles.stepTextContainer}>

                      <Text style={styles.stepTitle}>
                        {item.title}
                      </Text>

                      <Text style={styles.stepDescription}>
                        {item.description}
                      </Text>

                    </View>

                  </View>

                  {/* Divider */}
                  {index !== steps.length - 1 && (
                    <View style={styles.stepDivider} />
                  )}

                </View>
              ))}

            </View>

          </View>

        </ScrollView>

      </View>
    );
  }
}

export default StartWithPrayer;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  // Header

  header: {
    height: verticalScale(65),
    backgroundColor: '#F8F6FF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: moderateScale(15),
    borderBottomWidth: 1,
    borderBottomColor: '#E7E4EA',
  },

  backButton: {
    width: moderateScale(40),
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
    fontSize: moderateScale(19),
    fontWeight: 'bold',
    color: '#222222',
    fontFamily: Platform.OS === 'ios'
      ? 'Asul-Bold'
      : 'AsulBold',
  },

  headerRight: {
    width: moderateScale(40),
  },

  // ScrollView

  scrollContent: {
    paddingBottom: verticalScale(35),
  },

  // Hero Image

  heroContainer: {
    width: '100%',
    height: verticalScale(260),
    marginBottom: verticalScale(35),
  },

  heroImage: {
    width: '100%',
    height: '100%',
  },

  // Main Heading

  headingContainer: {
    alignItems: 'center',
    paddingHorizontal: moderateScale(15),
    marginBottom: verticalScale(20),
    marginTop: verticalScale(-50),
  },

  mainTitle: {
    fontSize: moderateScale(23),
    fontWeight: 'bold',
    color: Colors.wasilgreenthemecolorfifth,
    fontFamily: Platform.OS === 'ios'
      ? 'Asul-Bold'
      : 'AsulBold',
    textAlign: 'center',
  },

  description: {
    fontSize: moderateScale(15),
    color: Colors.white,
    textAlign: 'center',
    marginTop: verticalScale(5),
    fontFamily: Platform.OS === 'ios'
      ? 'Nunito Sans 7pt'
      : 'NunitoSansRegular',
  },

  // Common Cards

  card: {
    marginHorizontal: moderateScale(15),
    marginBottom: verticalScale(19),
    paddingHorizontal: moderateScale(18),
    paddingVertical: verticalScale(17),
    backgroundColor: Colors.wasilgreenthemecolor,
    borderWidth: 1,
    borderColor: Colors.wasilgreenborder,
    borderRadius: moderateScale(13),

    ...Platform.select({
      android: {
        elevation: 4,
      },
      ios: {
        shadowColor: '#A99AC5',
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.15,
        shadowRadius: 4,
      },
    }),
  },

  cardHeading: {
    fontSize: moderateScale(19),
    fontWeight: 'bold',
    color: Colors.wasilgreenthemecolorfifth,
    fontFamily: Platform.OS === 'ios'
      ? 'Asul-Bold'
      : 'AsulBold',
    marginBottom: verticalScale(15),
  },

  // Benefits

  benefitsList: {
    width: '100%',
  },

  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(11),
  },

  checkIcon: {
    width: moderateScale(23),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(8),
  },

  benefitText: {
    flex: 1,
    fontSize: moderateScale(14),
    color: Colors.white,
    lineHeight: moderateScale(22),
    fontFamily: Platform.OS === 'ios'
      ? 'Nunito Sans 7pt'
      : 'NunitoSansRegular',
  },

  // How to Start

  stepsList: {
    width: '100%',
  },

  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: verticalScale(5),
  },

  stepNumber: {
    width: moderateScale(27),
    height: moderateScale(27),
    borderRadius: moderateScale(20),
    backgroundColor: Colors.wasilgreenthemecolorfifth,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: moderateScale(10),
  },

  stepNumberText: {
    fontSize: moderateScale(15),
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  stepTextContainer: {
    flex: 1,
    justifyContent: 'center',
  },

  stepTitle: {
    fontSize: moderateScale(14),
    color: Colors.white,
    fontWeight: 'bold',
    fontFamily: Platform.OS === 'ios'
      ? 'Nunito Sans 7pt'
      : 'NunitoSansRegular',
  },

  stepDescription: {
    fontSize: moderateScale(14),
    color: Colors.white,
    marginTop: verticalScale(2),
    fontFamily: Platform.OS === 'ios'
      ? 'Nunito Sans 7pt'
      : 'NunitoSansRegular',
  },

  stepDivider: {
    height: 0.5,
    backgroundColor: Colors.white,
    marginVertical: verticalScale(12),
  },

});
