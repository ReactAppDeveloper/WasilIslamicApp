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
WasilNewaablutuiononeSvg,
WasilNewaablutuiontwoSvg,
WasilNewaablutuionthreeSvg,
WasilNewaablutuionfourtheSvg,
WasilNewaablutuionfifthSvg,
WasilNewaablutuionsixSvg,
WasilNewaablutuionsevenSvg,
WasilNewaablutuioneightSvg
} from "../../../assets/icons";


const headerImage = {
  uri: 'https://res.cloudinary.com/daof5pne5/image/upload/v1792403729/Group_37016_nj63q5.png',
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
        barStyle="dark-content"
        backgroundColor="#F4F0FF"
        translucent={false}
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
            icon={<WasilNewaablutuiononeSvg/>}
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
            icon={<WasilNewaablutuiontwoSvg/>}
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
            icon={<WasilNewaablutuionthreeSvg/>}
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
            icon={<WasilNewaablutuionfourtheSvg/>}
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
            icon={<WasilNewaablutuionfifthSvg/>}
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
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    paddingBottom: 20,
  },

  topHeader: {
    height: Platform.OS === 'ios' ? 105 : 75,
    backgroundColor: '#F4F0FF',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 18,
    paddingHorizontal: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#E8E1F5',
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  backArrow: {
    fontSize: 48,
    lineHeight: 40,
    color: '#202035',
    fontWeight: '300',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Regular'
        : 'AsulRegular',
  },

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: isSmallDevice ? 27 : 31,
    color: DARK_PURPLE,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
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
    borderColor: BORDER,
    backgroundColor: '#FFFFFF',
    padding: 8,
    position: 'relative',
    overflow: 'hidden',

    shadowColor: '#6D52B5',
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
    backgroundColor: '#E8DFFF',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 5,
  },

  numberText: {
    color: PURPLE,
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
    backgroundColor: LIGHT_PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
    paddingTop:8,
    marginBottom: 10,
  },

  iconText: {
    color: PURPLE,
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
    color: PURPLE,
    fontSize: 37,
    fontWeight: '300',
  },

  smallCardContent: {
    flex: 1,
  },

  cardTitle: {
    color: DARK_PURPLE,
    fontSize: 14,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  cardDescription: {
    marginTop: 10,
    color: TEXT_GREY,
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
    color: PURPLE,
    fontSize: 11,
    fontWeight: '700',
  },

  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 21,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrowText: {
    color: '#FFFFFF',
    fontSize: 24,
    left:1,
    fontWeight: '300',
    marginTop: -5,
  },

  arrowButtonLight: {
    backgroundColor: '#FFFFFF',
  },

  arrowTextLight: {
    color: DARK_PURPLE,
  },


  waveOne: {
    position: 'absolute',
    bottom: -35,
    left: -25,
    width: '130%',
    height: 85,
    backgroundColor: '#F5F1FF',
    borderRadius: 80,
    transform: [
      {
        rotate: '-5deg',
      },
    ],
  },

  waveTwo: {
    position: 'absolute',
    bottom: -60,
    left: -20,
    width: '130%',
    height: 75,
    backgroundColor: '#ECE5FF',
    borderRadius: 80,
    opacity: 0.6,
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
    backgroundColor: '#F8F6FF',
    borderWidth: 1,
    borderColor: BORDER,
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
    backgroundColor: '#E8DFFF',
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
    color: DARK_PURPLE,
    fontSize: 13,
    fontWeight: '700',
    fontFamily:
      Platform.OS === 'ios'
        ? 'Asul-Bold'
        : 'AsulBold',
  },

  wideDescription: {
    marginTop: 7,
    color: TEXT_GREY,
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
    borderColor: '#DDD5F3',
    backgroundColor: '#F8F6FF',
  },

  benefitsTitle: {
    color: DARK_PURPLE,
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
    color: '#6A6680',
    fontSize: 12,
    bottom:15,
    fontWeight: '600',
  },

  benefitsArrow: {
    width: 1,
    height: 8,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },

  benefitsArrowText: {
    color: DARK_PURPLE,
    fontSize: 32,
    lineHeight: 35,
  },

});