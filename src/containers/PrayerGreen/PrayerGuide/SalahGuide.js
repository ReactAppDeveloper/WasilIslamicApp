
import React, { Component } from 'react';
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  StatusBar,
  StyleSheet,Platform
} from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import {
  WasilNewFajrPWSvg,
  WasilNewDhuhrWSvg,
  WasilNewAsrPWSvg,
  WasilNewMagribPWSvg,
  WasilNewIshaPWSvg,
  WasilNewStandingGSvg,
  WasilNewRukuGSvg,
  WasilNewSujoodGSvg,
  WasilNewSittingGSvg,
  WasilNewTashudddGSvg
} from '../../../assets/icons';
import { Colors } from '../../../theme';
const HERO_IMAGE = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1794400701/prayertimes/Group_37026_imcaif.png',
};
const DAILY_PRAYERS = [
  {
    name: 'Fajr',
    rakah: "2 Rak'ah",
    icon: WasilNewFajrPWSvg,
    background: '#FFF8E3',
  },
  {
    name: 'Zuhr',
    rakah: "4 Rak'ah",
    icon: WasilNewDhuhrWSvg,
    background: '#E6F2FF',
  },
  {
    name: 'Asr',
    rakah: "4 Rak'ah",
    icon: WasilNewAsrPWSvg,
    background: '#FFF0E5',
  },
  {
    name: 'Maghrib',
    rakah: "3 Rak'ah",
    icon: WasilNewMagribPWSvg,
    background: '#FCE8EE',
  },
  {
    name: 'Isha',
    rakah: "4 Rak'ah",
    icon: WasilNewIshaPWSvg,
    background: '#F4EDFF',
  },
];

const SALAH_POSITIONS = [
  {
    title: 'Standing (Qiyam)',
    description: 'Recite Al-Fatihah and other Surahs.',
    icon: WasilNewStandingGSvg,
  },
  {
    title: 'Ruku (Bowing)',
    description: `Say "Subhana Rabbiyal 'Azim".`,
    icon: WasilNewRukuGSvg,
  },
  {
    title: 'Sujood (Prostration)',
    description: `Say "Subhana Rabbiyal 'A'la".`,
    icon: WasilNewSujoodGSvg,
  },
  {
    title: 'Sitting (Between Sujood)',
    description: `Sit and say "Rabbighfir li".`,
    icon: WasilNewSittingGSvg,
  },
  {
    title: 'Tashahhud (Sitting)',
    description: 'Recite the Tashahhud.',
    icon: WasilNewTashudddGSvg,
  },
];
class SalahGuide extends Component {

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
                            How to Pray (Salah)
                          </Text>
            
                          <Text style={styles.description}>
                            Understanding the true purpose and value of Salah
                          </Text>
            </View>

            <View style={styles.prayersCard}>

  <Text style={styles.sectionTitle}>
    Salah has 5 daily prayers
  </Text>

  <View style={styles.prayersRow}>

    {DAILY_PRAYERS.map((item, index) => {
      const PrayerIcon = item.icon;

      return (
        <View style={styles.prayerItem} key={index}>

          <View
            style={[
              styles.prayerIconContainer,
              { backgroundColor: item.background },
            ]}
          >
            <PrayerIcon
              width={moderateScale(55)}
              height={moderateScale(55)}
            />
          </View>

          <Text style={styles.prayerName}>
            {item.name}
          </Text>

          <Text style={styles.rakahText}>
            {item.rakah}
          </Text>

        </View>
      );
    })}

  </View>

            </View>


            <View style={styles.positionsCard}>

  <Text style={styles.positionsHeading}>
    Basic Positions in Salah
  </Text>

  <View style={styles.positionsList}>

    {SALAH_POSITIONS.map((item, index) => {
      const PositionIcon = item.icon;

      return (
        <View style={styles.positionItem} key={index}>

          {/* SVG Background Circle */}

          <View style={styles.positionIconContainer}>
            <PositionIcon
              width={moderateScale(43)}
              height={moderateScale(43)}
            />
          </View>

          {/* Position Text */}

          <View style={styles.positionTextContainer}>

            <Text style={styles.positionTitle}>
              {item.title}
            </Text>

            <Text style={styles.positionDescription}>
              {item.description}
            </Text>

          </View>

        </View>
      );
    })}

  </View>

            </View>
            
          </ScrollView>
        </View>
    
    );
  }
}

export default SalahGuide;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.wasilgreenthemecolor,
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
    marginTop: verticalScale(-20),
    marginBottom: verticalScale(16),
  },

  mainTitle: {
    fontSize: moderateScale(20),
    fontWeight: 'bold',
    color: Colors.wasilgreenthemecolorfifth,
   fontFamily: Platform.OS === 'ios' ? "Asul-Bold" : "AsulBold",
    textAlign: 'center',
  },

  description: {
    fontSize: moderateScale(12),
    color: Colors.white,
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
prayersCard: {
  marginHorizontal: moderateScale(16),
  paddingHorizontal: moderateScale(10),
  paddingVertical: verticalScale(20),
  borderWidth: 1,
  borderColor: Colors.wasilgreenborder,
  borderRadius: moderateScale(17),
  backgroundColor: Colors.wasilgreenthemecolor,
},

sectionTitle: {
  fontSize: moderateScale(17),
  color: Colors.wasilgreenthemecolorfifth,
  textAlign: 'center',
  marginBottom: verticalScale(18),
  fontFamily: Platform.OS === 'ios'
    ? 'Asul-Bold'
    : 'AsulBold',
},

prayersRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
},

prayerItem: {
  flex: 1,
  alignItems: 'center',
},

prayerIconContainer: {

  justifyContent: 'center',
  alignItems: 'center',
  marginBottom: verticalScale(9),
},

prayerName: {
  fontSize: moderateScale(13),
  color: Colors.white,
  fontWeight: 'bold',
  textAlign: 'center',
  fontFamily: Platform.OS === 'ios'
    ? 'Nunito Sans 7pt'
    : 'NunitoSansBold',
},

rakahText: {
  fontSize: moderateScale(11),
  color: Colors.white,
  textAlign: 'center',
  marginTop: verticalScale(3),
  fontFamily: Platform.OS === 'ios'
    ? 'Nunito Sans 7pt'
    : 'NunitoSansRegular',
},


// Basic Positions Card

positionsCard: {
  marginHorizontal: moderateScale(16),
  marginTop: verticalScale(15),
  paddingHorizontal: moderateScale(18),
  paddingVertical: verticalScale(20),
  borderWidth: 1,
  borderColor: Colors.wasilgreenborder,
  borderRadius: moderateScale(17),
  backgroundColor: Colors.wasilgreenthemecolor,
},

positionsHeading: {
  fontSize: moderateScale(18),
  color: Colors.white,
  marginBottom: verticalScale(17),
  fontFamily: Platform.OS === 'ios'
    ? 'Asul-Bold'
    : 'AsulBold',
},

positionsList: {
  width: '100%',
  gap: verticalScale(13),
},

positionItem: {
  flexDirection: 'row',
  alignItems: 'center',
},

positionIconContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: moderateScale(12),
},

positionTextContainer: {
  flex: 1,
  justifyContent: 'center',
},

positionTitle: {
  fontSize: moderateScale(15),
  color: Colors.white,
  fontWeight: 'bold',
  fontFamily: Platform.OS === 'ios'
    ? 'Nunito Sans 7pt'
    : 'NunitoSansBold',
},

positionDescription: {
  fontSize: moderateScale(13),
  color: Colors.white,
  marginTop: verticalScale(3),
  lineHeight: moderateScale(19),
  fontFamily: Platform.OS === 'ios'
    ? 'Nunito Sans 7pt'
    : 'NunitoSansRegular',
},
});
