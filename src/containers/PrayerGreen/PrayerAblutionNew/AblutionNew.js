import React from 'react';
import {
  StatusBar,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  LogBox,
  Text,
  Dimensions,
  Platform,
} from 'react-native';
import { Colors } from '../../../theme';
LogBox.ignoreAllLogs();
const { width } = Dimensions.get('window');
const isSmallDevice = width < 380;

const PURPLE = '#673AB7';
const DARK_PURPLE = '#17143D';
const LIGHT_PURPLE = '#F1ECFF';
const VERY_LIGHT_PURPLE = '#F8F6FF';
const BORDER = '#E4DFF2';
const TEXT_GREY = '#67647D';
const GREEN = '#168457';
import {
WasilNewaablutuiononeGSvg,
WasilNewaablutuiontwoGSvg,
WasilNewaablutuionthreeGSvg,
WasilNewaablutuionfourtheGSvg,
WasilNewaablutuionfifthGSvg,
WasilNewaablutuionsixSvg,
WasilNewaablutuionsevenSvg,
WasilNewaablutuioneightSvg
} from "../../../assets/icons";


const headerImage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1794388010/Group_37016_xaangz.png',
};
// Your existing images
const wudhubackimage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1766837805/prayertimes/ITW.png',
};

const wudhubackimage1 = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1766840010/prayertimes/WSBSG.png',
};

const wudhubackimage2 = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1766840145/prayertimes/WNYW.png',
};

const wudhubackimage3 = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1792411295/illustration-mosque_qgyp9w.png',
};

const wudhubackimage4 = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1766840146/prayertimes/MWSS.png',
};

const ArrowButton = ({ light = false }) => {
  return (
    <View
      style={[
        styles.arrowButton,
        light && styles.arrowButtonLight,
      ]}
    >
      <Text
        style={[
          styles.arrowText,
          light && styles.arrowTextLight,
        ]}
      >
        ›
      </Text>
    </View>
  );
};



const IconCircle = ({ icon }) => {
  return (
    <View style={styles.iconCircle}>
      <Text style={styles.iconText}>{icon}</Text>
    </View>
  );
};
const IconCircle1 = ({ icon }) => {
  return (
    <View style={styles.iconCircle1}>
      <Text style={styles.iconText1}>{icon}</Text>
    </View>
  );
};



const SmallCard = ({
  number,
  icon,
  title,
  description,
  meta,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.smallCard}
    >
      {/* Number */}
      <View style={styles.numberBadge}>
        <Text style={styles.numberText}>{number}</Text>
      </View>

      {/* Icon */}
      <IconCircle icon={icon} />

      {/* Content */}
      <View style={styles.smallCardContent}>
        <Text style={styles.cardTitle}>{title}</Text>

        <Text style={styles.cardDescription}>
          {description}
        </Text>
      </View>

      {/* Bottom */}
      <View style={styles.cardBottom}>
        <Text style={styles.metaText}>{meta}</Text>

        <ArrowButton />
      </View>
    </TouchableOpacity>
  );
};

const WideCard = ({
  number,
  icon,
  title,
  description,
  meta,
  onPress,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.wideCard}
    >
      {/* Number */}
      <View style={styles.wideNumberBadge}>
        <Text style={styles.numberText}>{number}</Text>
      </View>

      <View style={styles.wideCardRow}>

        {/* Icon */}
        <IconCircle1 icon={icon} />

        {/* Text */}
        <View style={styles.wideContent}>
          <Text style={styles.wideTitle}>
            {title}
          </Text>

          <Text style={styles.wideDescription}>
            {description}
          </Text>
        </View>
      </View>

      {/* Bottom */}
      <View style={styles.wideBottom}>
        <Text style={styles.metaText}>{meta}</Text>
        <ArrowButton />
      </View>

    </TouchableOpacity>
  );
};

const AblutionNew = ({ navigation }) => {

  return (
    <View style={styles.container}>

      <StatusBar
        backgroundColor="#F4F0FF"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        <View style={styles.heroContainer}>

          {/* Image */}
          <Image
            source={headerImage}
            style={styles.heroImage}
            resizeMode="contain"
          />

        </View>

        <View style={styles.threeCardRow}>

          <SmallCard
            number="01"
            icon={<WasilNewaablutuiononeGSvg/>}
            title={
              <>
                Introduction{'\n'}
                to Wudhu
              </>
            }
            description={
              <>
                Understand the{'\n'}
                importance, virtues{'\n'}
                and wisdom of{'\n'}
                Wudhu.
              </>
            }
            meta="5 min read"
            onPress={() =>
              navigation.navigate('IntoWudhuNew')
            }
          />

          <SmallCard
            number="02"
            icon={<WasilNewaablutuiontwoGSvg/>}
            title={
              <>
                Wudhu Step{'\n'}
                by Step
              </>
            }
            description={
              <>
                Follow the complete{'\n'}
                step-by-step{'\n'}
                process with clear{'\n'}
                images.
              </>
            }
            meta="12 steps"
            onPress={() =>
              navigation.navigate('AblutionWaduStepNew')
            }
          />

          <SmallCard
            number="03"
            icon={<WasilNewaablutuionthreeGSvg/>}
            title={
              <>
                What Nullifies{'\n'}
                Your Wudhu?
              </>
            }
            description={
              <>
                Learn the actions{'\n'}
                and things that{'\n'}
                break your{'\n'}
                Wudhu.
              </>
            }
            meta="8 Items"
            onPress={() =>
              navigation.navigate('NullifiesNew')
            }
          />

        </View>

        <View style={styles.twoCardRow}>

          <WideCard
            number="04"
            icon={<WasilNewaablutuionfourtheGSvg/>}
            title={
              <>
                How to perform{'\n'}
                Tayammum?
              </>
            }
            description={
              <>
                Simple steps for{'\n'}
                dry ablution when{'\n'}
                water is not{'\n'}
                available.
              </>
            }
            meta="6 steps"
            onPress={() =>
              navigation.navigate('TayammumScreen')
            }
          />

          <WideCard
            number="05"
            icon={<WasilNewaablutuionfifthGSvg/>}
            title={
              <>
                Making Wudhu{'\n'}
                While Wearing{'\n'}
                Socks or Shoes?
              </>
            }
            description={
              <>
                Learn the correct{'\n'}
                way according to{'\n'}
                Islamic guidelines.
              </>
            }
            meta="Guidance"
            onPress={() =>
              navigation.navigate('WearingSockWudhu')
            }
          />

        </View>

        <View style={styles.benefitsContainer}>

          <Text style={styles.benefitsTitle}>
            Benefits of Wudhu
          </Text>

          <View style={styles.benefitsRow}>

            <Image
              source={wudhubackimage3}
              style={styles.benefitsImage}
              resizeMode="cover"
            />

            {/* Benefit 1 */}
            <View style={styles.benefitItem}>

              <View style={styles.greenIconCircle}>
                <WasilNewaablutuionsixSvg/>
              </View>

              <Text style={styles.benefitText}>
                Removes sins
              </Text>

            </View>


            {/* Benefit 2 */}
            <View style={styles.benefitItem}>

              <View style={styles.greenIconCircle}>
                <WasilNewaablutuionsevenSvg/>
              </View>

              <Text style={styles.benefitText}>
                Brings clarity
              </Text>

            </View>


            <View style={styles.benefitItem}>

              <View style={styles.greenIconCircle}>
                <WasilNewaablutuioneightSvg/>
              </View>

              <Text style={styles.benefitText}>
                Attracts{'\n'}
                blessings
              </Text>

            </View>


          </View>

        </View>


        <View style={{ height: 30 }} />

      </ScrollView>

    </View>
  );
};

export default AblutionNew;


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  scrollContent: {
    paddingBottom: 20,
  },

  heroContainer: {
    width: '92%',
    height:200,
    alignSelf: 'center',
    marginTop: 24,
    borderRadius: 10,
    overflow: 'hidden',
    position: 'relative',
  },

  heroImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    right: 0,
  },

  threeCardRow: {
    width: '92%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  smallCard: {
    width: 125,
    height: 230,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: Colors.wasilgreenborder,
    backgroundColor: Colors.wasilgreenthemecolor,
    padding: 8,
    position: 'relative',
    overflow: 'hidden',
    shadowColor: Colors.wasilgreenthemecolor,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 2,
  },

  numberBadge: {
    position: 'absolute',
    right: 13,
    top: 13,
    width: 30,
    height: 22,
    paddingHorizontal: 2,
    borderRadius: 10,
    backgroundColor:Colors.wasilgreenthemecolorsecond,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },

  numberText: {
    color: Colors.wasilgreenthemecolorfifth,
    fontSize: 12,
    fontWeight: '800',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 41,
    backgroundColor: "#01401C",
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
    paddingTop:8,
    marginBottom: 10,
  },

  iconText: {
    color: Colors.white,
    fontSize: 37,
    fontWeight: '300',
  },
  iconCircle1: {
    width: 60,
    height: 60,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    paddingTop:8,
    right: 7,
  },

  iconText1: {
    color: Colors.white,
    fontSize: 37,
    fontWeight: '300',
  },

  smallCardContent: {
    flex: 1,
  },

  cardTitle: {
    color: Colors.wasilgreenthemecolorfifth,
    fontSize: 14,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  cardDescription: {
    marginTop: 10,
    color: Colors.white,
    fontSize: 10,
    fontWeight: '400',
  },

  cardBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 5,
  },

  metaText: {
    color: Colors.wasilgreenthemecolorfifth,
    fontSize: 11,
    fontWeight: '700',
  },

  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 21,
    backgroundColor: Colors.wasilgreenthemecolorfifth,
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrowText: {
    color: '#000000',
    fontSize: 24,
    left:1,
    fontWeight: '300',
    marginTop: -3,
  },

  arrowButtonLight: {
    backgroundColor: '#000000',
  },

  arrowTextLight: {
    color: DARK_PURPLE,
  },

  twoCardRow: {
    width: '92%',
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
  },

  wideCard: {
    width: 193,
    height: 200,
    borderRadius: 19,
    backgroundColor:Colors.wasilgreenthemecolor,
    borderWidth: 1,
    borderColor: Colors.wasilgreenborder,
    padding: 20,
    overflow: 'hidden',
    position: 'relative',
  },

  wideNumberBadge: {
    alignSelf: 'flex-start',
    width: 30,
    height: 22,
    paddingHorizontal: 2,
    borderRadius: 10,
    bottom:5,
    backgroundColor: Colors.wasilgreenthemecolorsecond,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 5,
  },

  wideCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    bottom: 15,
    zIndex: 5,
  },


  wideContent: {
    marginLeft: 5,
    width: '65%',
  },

  wideTitle: {
    color: Colors.wasilgreenthemecolorfifth,
    fontSize: 13,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  wideDescription: {
    marginTop: 7,
    color: Colors.white,
    fontSize: 10,
  },

  wideBottom: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 5,
    top:5
  },

  benefitsContainer: {
    width: '92%',
    alignSelf: 'center',
    marginTop: 26,
    padding: 22,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: Colors.wasilgreenborder,
    backgroundColor: Colors.wasilgreenthemecolor
  },

  benefitsTitle: {
    color: Colors.white,
    fontSize: 20,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
    marginBottom: 20,
  },

  benefitsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  benefitsImage: {
    width: width * 0.28,
    height: width * 0.18,
    borderRadius: 15,
    marginRight: 15,
  },

  benefitItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  greenIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  greenIcon: {
    color: GREEN,
    fontSize: 40,
    fontWeight: '500',
  },

  benefitText: {
    textAlign: 'center',
    color: Colors.white,
    fontSize: 12,
    bottom:15,
    fontWeight: '600',
  },
});