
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
  WuduIntentionBSvg,
  WuduHandsBSvg,
  WuduMouthBSvg,
  WuduNoseBSvg,
  WuduFaceBSvg,
  WuduArmsBSvg,
  WuduHeadBSvg,
  WuduEarsBSvg,
  WuduFootBSvg
} from '../../../assets/icons';
import { Colors } from '../../../theme';
const HERO_IMAGE = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1794474321/prayertimes/Group_37031_nideln.png',
};
const WUDU_STEPS = [
  {
    number: '1',
    title: 'Intention (Niyyah)',
    description: 'Make intention to purify yourself for prayer.',
    icon: WuduIntentionBSvg,
  },
  {
    number: '2',
    title: 'Wash Hands',
    description: 'Wash both hands up to the wrists, 3 times.',
    icon: WuduHandsBSvg,
  },
  {
    number: '3',
    title: 'Rinse Mouth',
    description: 'Rinse your mouth thoroughly, 3 times.',
    icon: WuduMouthBSvg,
  },
  {
    number: '4',
    title: 'Clean Nose',
    description: 'Sniff water into the nose and blow it out, 3 times.',
    icon: WuduNoseBSvg,
  },
  {
    number: '5',
    title: 'Wash Face',
    description: 'Wash the entire face from forehead to chin, 3 times.',
    icon: WuduFaceBSvg,
  },
  {
    number: '6',
    title: 'Wash Arms',
    description: 'Wash right arm then left arm up to the elbows, 3 times.',
    icon: WuduArmsBSvg,
  },
  {
    number: '7',
    title: 'Wipe Head',
    description: 'Wipe your head with wet hands.',
    icon: WuduHeadBSvg,
  },
  {
    number: '8',
    title: 'Clean Ears',
    description: 'Wipe the inside and outside of both ears.',
    icon: WuduEarsBSvg,
  },
  {
    number: '9',
    title: 'Wash Feet',
    description: 'Wash both feet up to the ankles, 3 times.',
    icon: WuduFootBSvg,
  },
];
class StepWudhuGuide extends Component {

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
                            How to Perform Wudu
                          </Text>
            
                          <Text style={styles.description}>
                            Step-by-step guide with images.
                          </Text>
            </View>

            <View style={styles.stepsContainer}>

  {WUDU_STEPS.map((item, index) => {
    const PersonIcon = item.icon;

    return (
      <View style={styles.stepCard} key={index}>

        {/* Step Number */}

        <View style={styles.stepNumber}>
          <Text style={styles.stepNumberText}>
            {item.number}
          </Text>
        </View>

        {/* Step Information */}

        <View style={styles.stepTextContainer}>

          <Text style={styles.stepTitle}>
            {item.title}
          </Text>

          <Text style={styles.stepDescription}>
            {item.description}
          </Text>

        </View>

        {/* Person SVG */}

        <View style={styles.stepImageContainer}>
          <PersonIcon
            width={moderateScale(95)}
            height={verticalScale(75)}
          />
        </View>

      </View>
    );
  })}

</View>
            
          </ScrollView>
        </View>
    
    );
  }
}

export default StepWudhuGuide;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.intermediate1,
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
    color: Colors.white,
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
    backgroundColor: Colors.intermediate1,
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
    color: '#FFFFFF',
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
stepsContainer: {
  width: '100%',
  paddingHorizontal: moderateScale(15),
  marginTop: verticalScale(8),
  gap: verticalScale(7),
},

stepCard: {
  width: '100%',
  minHeight: verticalScale(92),
  borderWidth: 0.7,
  borderColor: '#FFFFFF',
  borderRadius: moderateScale(13),
  backgroundColor: Colors.intermediate1,

  flexDirection: 'row',
  alignItems: 'center',

  paddingHorizontal: moderateScale(12),
  paddingVertical: verticalScale(9),
},

// Number Circle

stepNumber: {
  width: moderateScale(29),
  height: moderateScale(29),
  borderRadius: moderateScale(20),
  backgroundColor: '#7F76B7',

  justifyContent: 'center',
  alignItems: 'center',

  marginRight: moderateScale(12),
  alignSelf: 'flex-start',
  marginTop: verticalScale(1),
},

stepNumberText: {
  fontSize: moderateScale(15),
  color: '#FFFFFF',
  fontWeight: 'bold',
  textAlign: 'center',
  lineHeight: moderateScale(20),
},

// Text

stepTextContainer: {
  flex: 1,
  justifyContent: 'center',
  paddingRight: moderateScale(3),
},

stepTitle: {
  fontSize: moderateScale(14),
  color: '#FFFFFF',
  fontWeight: 'bold',
  fontFamily: Platform.OS === 'ios'
    ? 'Nunito Sans 7pt'
    : 'NunitoSansBold',
  marginBottom: verticalScale(2),
},

stepDescription: {
  fontSize: moderateScale(11),
  color: '#FFFFFF',
  lineHeight: moderateScale(19),
  fontFamily: Platform.OS === 'ios'
    ? 'Nunito Sans 7pt'
    : 'NunitoSansRegular',
},

stepImageContainer: {
  width: moderateScale(75),
  height: verticalScale(55),
  justifyContent: 'center',
  alignItems: 'center',
  marginLeft: moderateScale(1),
},
});
