
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
  TouchableOpacity,
  StatusBar,
  Platform,
} from 'react-native';
import { Colors } from '../../theme';
import {
  WasilNeShahadahOneSvg,
  WasilNeShahadahTwoSvg,
  WasilNeShahadahThreeSvg,
  WasilNeShahadahFourthSvg
} from '../../assets/icons';

const PURPLE = '#673AB7';

const shahadahbackimage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1766518381/shahadah/shahadahbg.png',
};

const shahadahstepsimage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1766518380/shahadah/shahadahstepbg.png',
};

const ShahadahStepThree = ({ navigation }) => {
  const handleContinue = () => {
    navigation.navigate('ShahadahFinal');
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#F0EAFE"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero section */}
        <View style={styles.headerWrapper}>
               <Image source={shahadahbackimage} style={styles.headerImage} />
               <View style={styles.headerOverlay}>
                 <Text style={styles.headerText}>
                   If you're ready to enter Islam, the process begins with the
                   Shahadah, the declaration of faith. This step is simple but deeply
                   meaningful.
                 </Text>
               </View>
             </View>

        <ImageBackground
          source={shahadahstepsimage}
          style={styles.card}
          imageStyle={styles.cardBackground}
        >
          <View style={styles.stepBadge}>
            <Text style={styles.stepText}>STEP 3</Text>
          </View>

          <Text style={styles.cardTitle}>
            What Happens Next?
          </Text>

          <View style={styles.dashedLine} />

          <Text style={styles.cardDescription}>
            You've taken a beautiful step. Here's what you can
            do now:
          </Text>

          {/* Learn the basics */}
          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
             <WasilNeShahadahOneSvg/>
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>
                Learn the Basics of Islam
              </Text>
              <Text style={styles.infoDescription}>
                Start with the core beliefs, pillars of Islam,
                and daily practices.
              </Text>
            </View>
          </View>

          {/* Make dua */}
          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
              <WasilNeShahadahTwoSvg/>
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Make Dua</Text>
              <Text style={styles.infoDescription}>
                Ask Allah to guide you, strengthen you, and
                increase your faith.
              </Text>
            </View>
          </View>

          {/* Community */}
          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
             <WasilNeShahadahThreeSvg/>
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>
                Connect with a Muslim Community
              </Text>
              <Text style={styles.infoDescription}>
                You don't have to do this alone. We're here
                for you.
              </Text>
            </View>
          </View>

          {/* Take your time */}
          <View style={styles.infoRow}>
            <View style={styles.iconContainer}>
             <WasilNeShahadahFourthSvg/>
            </View>

            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>
                Take it One Step at a Time
              </Text>
              <Text style={styles.infoDescription}>
                Islam is a journey of the heart. Go at your
                own pace.
              </Text>
            </View>
          </View>
        </ImageBackground>

        {/* Continue button */}
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.primaryButton}
          onPress={handleContinue}
          accessibilityRole="button"
        >
          <Text style={styles.primaryButtonText}>
            Continue Learning
          </Text>
        </TouchableOpacity>

        <View style={{ height: 10 }} />
      </ScrollView>
    </View>
  );
};

export default ShahadahStepThree;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingBottom: 16,
  },

  hero: {
    width: '100%',
    height: 330,
    position: 'relative',
  },

  headerWrapper: {
  width: '100%',
  aspectRatio: 16 / 9,
},
headerImage: {
  width: '100%',
  height: '100%',
  resizeMode: 'cover',
},
headerOverlay: {
  backgroundColor:"#FFFFFFF",
  position: 'absolute',
  bottom: 120,
  left: 16,
  right: 16,
  padding: 14,
  borderRadius: 14,
},
  headerText: {
    fontSize: 15,
    textAlign: 'center',
    color: Colors.wasilnewthemecolorsecond,
    fontWeight: '500',
    fontFamily:"NunitoSans-SemiBold"
  },

  card: {
   margin: 16,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.wasilnewthemecolorsecond,
    backgroundColor: '#EEEEEE',
    overflow: 'hidden',
  },

  cardBackground: {
   resizeMode: 'cover'
  },

  stepBadge: {
    backgroundColor: PURPLE,
    paddingHorizontal: 22,
    paddingVertical: 9,
    borderRadius: 30,
    alignSelf: 'flex-start',
    marginBottom: 20,
  },

  stepText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    fontFamily: 'NunitoSans-Bold',
  },

  cardTitle: {
    color: PURPLE,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 1,
    fontFamily:
      Platform.OS === 'ios' ? 'Asul-Bold' : 'AsulBold',
  },

  dashedLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#8B82B6',
    borderStyle: 'dashed',
    marginBottom: 14,
  },

  cardDescription: {
    fontSize: 15,
    color: '#292929',
    marginBottom: 14,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  iconContainer: {
    width: 78,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  iconText: {
    fontSize: 35,
    color: '#8960D6',
  },

  peopleIcon: {
    fontSize: 46,
    color: '#8960D6',
  },

  infoContent: {
    flex: 1,
  },

  infoTitle: {
    color: PURPLE,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '700',
    marginBottom: 2,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSans-Bold',
  },

  infoDescription: {
    color: '#292929',
    fontSize: 15,
    lineHeight: 22,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  primaryButton: {
    width: '73%',
    minHeight: 48,
    marginTop: 10,
    marginBottom: 8,
    alignSelf: 'center',
    borderRadius: 32,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },
});
