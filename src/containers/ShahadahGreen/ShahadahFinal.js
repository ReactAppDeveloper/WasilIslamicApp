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
import { Colors } from '../../theme';

const PURPLE = '#673AB7';

const shahadahWelcomeImage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1794397150/shahadah/Group_37024_torgzp.png',
};

const ShahadahFinal = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FFFFFF"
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
              Alhamdulillah!
            </Text>

            <Text style={styles.toIslam}>
              Welcome to Islam
            </Text>

            <Text style={styles.subtitle}>
              May Allah make your journey easy.{'\n'}Fill your heart with faith and grant {'\n'}you success in this life and the Hereafter.
            </Text>
          </View>

          <View style={styles.supportCard}>
            <View style={styles.heartCircle}>
              <Text style={styles.heart}>♥</Text>
            </View>

            <Text style={styles.supportTitle}>
              You're Now Part of the Ummah
            </Text>

            <Text style={styles.supportText}>
              Millions of Muslims around the world
              {'\n'}
              welcome you with open hearts.
            </Text>

            <TouchableOpacity
              accessibilityRole="button"
              activeOpacity={0.85}
              onPress={() =>
                navigation.navigate('GuestNew')
              }
              style={styles.primaryButton}
            >
              <Text style={styles.primaryButtonText}>
                Explore The Wasil App
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </View>
  );
};

export default ShahadahFinal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    height: Platform.OS === 'ios' ? 58 : 54,
    backgroundColor: '#F0EAFD',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  },

  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
  },

  backArrow: {
    fontSize: 42,
    lineHeight: 44,
    color: '#222',
    marginTop: -4,
  },

  headerTitle: {
    color: '#222',
    fontSize: 22,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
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
    fontSize: 28,
    color: '#FFFFFF',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Regular'
        : 'AsulRegular',
  },

  toIslam: {
    fontSize: 34,
    lineHeight: 44,
    color: "#FFF",
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 12,
    textAlign: 'center',
    color: '#FFF',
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
    backgroundColor: Colors.wasilgreenthemecolorfifth,
    alignItems: 'center',
    justifyContent: 'center',
  },

  heart: {
    color: '#000000',
    fontSize: 48,
    lineHeight: 54,
  },

  supportTitle: {
    fontSize: 26,
    color: '#111',
    marginBottom: 1,
    textAlign:"center",
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  supportText: {
    fontSize: 10,
    textAlign: 'center',
    color: '#111',
    marginBottom: 15,
    fontFamily:
      Platform.OS === 'ios'
        ? 'Nunito Sans 7pt'
        : 'NunitoSansRegular',
  },

  primaryButton: {
    width: '100%',
    minHeight: 60,
    borderRadius: 32,
    backgroundColor: Colors.wasilgreenthemecolorfifth,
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