import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Platform,
} from 'react-native';

const PURPLE = '#673AB7';

const shahadahWelcomeImage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1792424073/shahadah/image_43_mrmp9n.png',
};

const ShahadahWelcomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#000000"
      />

      <ImageBackground
        source={shahadahWelcomeImage}
        style={styles.background}
        imageStyle={styles.backgroundImage}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Welcome Text */}
          <View style={styles.welcomeCopy}>
            <Text style={styles.welcome}>
              Welcome
            </Text>

            <Text style={styles.toIslam}>
              to Islam
            </Text>

            <Text style={styles.subtitle}>
              May Allah guide and bless you
              {'\n'}
              on this beautiful path!
            </Text>
          </View>

          <View style={styles.supportCard}>
            <View style={styles.heartCircle}>
              <Text style={styles.heart}>♥</Text>
            </View>

            <Text style={styles.supportTitle}>
              You're not alone
            </Text>

            <Text style={styles.supportText}>
              Millions of people around the world
              {'\n'}
              find peace and purpose through Islam
              {'\n'}
              We're here to support you every step
            </Text>

            <TouchableOpacity
              accessibilityRole="button"
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('ShahadahNew')
              }
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                Begin Shahada
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export default ShahadahWelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

 

 

  headerSpacer: {
    width: 44,
  },

  background: {
    flex: 1,
  },

  backgroundImage: {
    paddingBottom:20,
     resizeMode: "stretch",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingTop: 76,
    paddingBottom: 28,
  },

  welcomeCopy: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  welcome: {
    fontSize: 34,
    color: '#000',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Regular'
        : 'AsulRegular',
  },

  toIslam: {
    fontSize: 54,
    lineHeight: 64,
    color: PURPLE,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 20,
    lineHeight: 29,
    textAlign: 'center',
    color: '#111',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  supportCard: {
    marginHorizontal: 22,
    marginTop: 44,
    paddingHorizontal: 18,
    paddingTop: 28,
    paddingBottom: 22,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.82)',
    alignItems: 'center',
  },

  heartCircle: {
    position: 'absolute',
    top: -56,
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heart: {
    color: '#FFFFFF',
    fontSize: 48,
    lineHeight: 54,
  },

  supportTitle: {
    fontSize: 26,
    color: '#111',
    marginBottom: 1,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  supportText: {
    fontSize: 12,
    textAlign: 'center',
    color: '#111',
    marginBottom: 20,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  primaryButton: {
    width: '100%',
    minHeight: 60,
    borderRadius: 32,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  primaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '600',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },
});