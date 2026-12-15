
import React, { Component } from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,Platform
} from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';

import {
  WasilNewQuranBannerSvg,
  WasilCheckIconSvg,
} from '../../../assets/icons';
import { Colors } from '../../../theme';
const HERO_IMAGE = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1793873274/prayertimes/Group_37029_z7skn7.png',
};
class WhyDoWePray extends Component {

  render() {
    return (
     
        <View style={styles.container}>
        <StatusBar backgroundColor="#F0ECFF"/>
          <ScrollView
            showsVerticalScrollIndicator={false}
            bounces={false}
            contentContainerStyle={styles.scrollContent}>

            <View style={styles.heroContainer}>
              <ImageBackground
                source={HERO_IMAGE}
                style={styles.heroImage}
                resizeMode="cover"/>
            </View>

            <View style={styles.headingContainer}>
                          <Text style={styles.mainTitle}>
                            Why Do We Pray?
                          </Text>
            
                          <Text style={styles.description}>
                            Understanding the true purpose and value of Salah.
                          </Text>
            </View>
            
            <View style={styles.headerWrapper}>
            <WasilNewQuranBannerSvg style={styles.banner} />
              <View style={styles.textContainer}>

                <Text style={styles.description1}>
                   Allah says in the Quran:
                  </Text>
                  
                  <Text style={styles.subtitletrans}>
                   "Indeed, prayer prohibits immorality and wrongdoing."
                  </Text>
      
            
              </View>
           
            </View>
            <Text style={styles.description2}>
                Allah says in the Quran:
            </Text>
            <View style={styles.benefitsList}>
  {[
    'It connects you with Allah 5 times a day.',
    'It brings peace to your heart.',
    'It keeps you away from bad deeds.',
    'It is the first thing we will be asked about on the Day of Judgment.',
    'It is a pillar of Islam.',
  ].map((item, index) => (
    <View style={styles.benefitItem} key={index}>

      <View style={styles.checkIcon}>
  <WasilCheckIconSvg
  />
</View>
      <Text style={styles.benefitText}>
        {item}
      </Text>

    </View>
  ))}
</View>
           


          </ScrollView>
        </View>
    
    );
  }
}

export default WhyDoWePray;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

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
    marginTop: verticalScale(-50),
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
   headerWrapper: {
        width: "100%",
        height: 120,
        right:1,
        alignItems: 'center',  
        position: 'relative',
        justifyContent: 'center',
        flexDirection:"column"
      },
      
       banner: {
        width: '100%',
      },
      textContainer: {
        position: 'absolute',
        alignItems: 'center',
        justifyContent: 'center', 
      },
    
      description1: {
        width:300,
      fontSize: 15,
      color: Colors.wasilnewthemecolorsecond,
      textAlign:"center",
      fontFamily:Platform.OS === 'ios' ? "Nunito Sans 7pt" : "NunitoSansRegular",
      },
       description2: {
        width:300,
        fontSize: 16,
        color: Colors.wasilnewthemecolorsecond,
        marginLeft: 15,
        marginTop:15,
        fontFamily:Platform.OS === 'ios' ? "Nunito Sans 7pt" : "NunitoSansRegular",
      },
      
      subtitletrans: {
        fontSize: 15,
        width:250,
        top:8,
        color: Colors.secondary,
        textAlign:"center",
        fontFamily:Platform.OS === 'ios' ? "Nunito Sans 7pt" : "NunitoSansRegular",
      },
benefitsList: {
  width: '100%',
  paddingHorizontal: moderateScale(15),
  marginTop: verticalScale(12),
  marginBottom: verticalScale(1),
},

benefitItem: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  marginBottom: verticalScale(5),
},

checkIcon: {
  marginRight: moderateScale(13),
  marginTop: verticalScale(1.5),
  justifyContent: 'center',
  alignItems: 'center',
},

checkMark: {
  color: '#FFFFFF',
  fontSize: moderateScale(17),
  fontWeight: 'bold',
  lineHeight: moderateScale(22),
},

benefitText: {
  flex: 1,
  fontSize: moderateScale(15),
  color: '#242433',
  lineHeight: moderateScale(22),
  fontFamily: Platform.OS === 'ios'
    ? 'Asul-Regular'
    : 'AsulRegular',
},
});
