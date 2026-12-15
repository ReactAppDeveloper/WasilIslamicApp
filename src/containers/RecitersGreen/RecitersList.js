import React, {useEffect, useMemo, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  TextInput,
  Dimensions,
  Platform,
} from 'react-native';
import {Colors} from '../../theme';
import {SearchSVG,WasilNewReciterAllSvg,WasilNewReciterBookSvg,WasilNewReciterSoundSvg,WasilNewReciterBookOneGSvg,WasilNewReciterSoundOneGSvg,WasilNewReciterBGGSvg} from '../../assets/icons';
import reciters from './newreciters';

const {width} = Dimensions.get('window');
const HORIZONTAL_PADDING = 16;
const CARD_GAP = 16;
const CARD_WIDTH = (width - HORIZONTAL_PADDING * 2 - CARD_GAP) / 2;

const PURPLE = Colors.wasilgreenthemecolor;
const LIGHT_PURPLE = Colors.wasilgreenthemecolorsecond;
const BORDER = Colors.wasilgreenborder;
const TEXT_GRAY = Colors.wasilgreentext;

const TABS = [
  {label: 'All Reciters', value: 'all', icon: 'grid'},
  {label: 'Murattal', value: 'Murattal', icon: 'book'},
  {label: 'Mujawwad', value: 'Mujawwad', icon: 'sound'},
];

const getStyleName = item => item.style?.name || '';

const RecitersList = ({navigation}) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [extraStyle, setExtraStyle] = useState('');

  useEffect(() => {
    setData(reciters);
    setLoading(false);
  }, []);

  const extraStyles = useMemo(() => {
    return [
      ...new Set(
        data
          .map(getStyleName)
          .filter(
            style =>
              style &&
              !['Murattal', 'Mujawwad'].includes(style),
          ),
      ),
    ];
  }, [data]);

  const filteredData = useMemo(() => {
    const query = search.trim().toLowerCase();

    return data.filter(item => {
      const styleName = getStyleName(item);

      const matchesSearch =
        !query ||
        item.name?.toLowerCase().includes(query) ||
        item.translated_name?.name?.toLowerCase().includes(query) ||
        styleName.toLowerCase().includes(query) ||
        item.style?.description?.toLowerCase().includes(query);

      const matchesTab =
        activeTab === 'all' ||
        styleName.toLowerCase().startsWith(activeTab.toLowerCase());

      const matchesExtraStyle =
        !extraStyle || styleName === extraStyle;

      return matchesSearch && matchesTab && matchesExtraStyle;
    });
  }, [data, search, activeTab, extraStyle]);

  const selectTab = value => {
    setActiveTab(value);
    setExtraStyle('');
  };

  const openReciter = item => {
    navigation.navigate('ReciterDetail', {
      name: item.name,
      reciterId: item.id,
      reciterName: item.name,
    });
  };

  const renderTabIcon = (icon, selected) => {
  const color = selected ? '#FFFFFF' : '#FFFFFF';

  if (icon === 'grid') {
    return <WasilNewReciterAllSvg color={color} />;
  }

  if (icon === 'book') {
    return <WasilNewReciterBookSvg color={color} />;
  }

  if (icon === 'sound') {
    return <WasilNewReciterSoundSvg color={color} />;
  }

  return null;
};

  const renderItem = ({item}) => {
    const isMujawwad = getStyleName(item)
      .toLowerCase()
      .startsWith('mujawwad');

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.88}
       onPress={() => openReciter(item)}>
  <View pointerEvents="none" style={styles.backgroundWrapper}>
    <WasilNewReciterBGGSvg
    />
  </View>

        <View style={styles.badge}>
           <Text style={styles.badgeIcon}>
  {isMujawwad ? (
    <WasilNewReciterSoundOneGSvg />
  ) : (
    <WasilNewReciterBookOneGSvg />
  )}
  </Text>

  <Text numberOfLines={1} style={styles.badgeText}>
    {getStyleName(item)}
  </Text>
        </View>

        <View style={styles.avatarWrapper}>
          <Image
            source={item.image}
            style={styles.avatar}
            resizeMode="cover"
          />
        </View>

        <Text style={styles.name} numberOfLines={2}>
          {item.translated_name?.name || item.name}
        </Text>

        <Text style={styles.description} numberOfLines={4}>
          {item.style?.description || ''}
        </Text>

        <TouchableOpacity
          style={styles.arrowButton}
          activeOpacity={0.75}
          onPress={() => openReciter(item)}>
          <Text style={styles.arrowText}>›</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={PURPLE} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={Colors.black} />

      <View style={styles.searchBox}>
        <View style={styles.searchIcon}>
          <SearchSVG />
        </View>

        <TextInput
          placeholder="Search reciters or style..."
          placeholderTextColor="#858585"
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
          returnKeyType="search"
          autoCorrect={false}
        />

        <View
          style={styles.filterButton}>
          <View style={styles.filterLineLong} />
          <View style={styles.filterLineMedium} />
          <View style={styles.filterLineShort} />
        </View>
      </View>

      <View style={styles.tabsContainer}>
      {TABS.map(tab => {
  const selected = activeTab === tab.value && !extraStyle;

  return (
    <TouchableOpacity
      key={tab.value}
      style={[
        styles.tab,
        selected && styles.activeTab,
      ]}
      onPress={() => selectTab(tab.value)}
      activeOpacity={0.8}
    >
      {renderTabIcon(tab.icon, selected)}

      <Text
        style={[
          styles.tabText,
          selected && styles.activeTabText,
        ]}
      >
        {tab.label}
      </Text>
    </TouchableOpacity>
  );
})}
      </View>

     
        {/* <View style={styles.extraFilters}>
          <TouchableOpacity
            style={[
              styles.extraFilter,
              !extraStyle && styles.selectedExtraFilter,
            ]}
            onPress={() => setExtraStyle('')}>
            <Text
              style={[
                styles.extraFilterText,
                !extraStyle && styles.selectedExtraFilterText,
              ]}>
              All styles
            </Text>
          </TouchableOpacity>

          {extraStyles.map(style => (
            <TouchableOpacity
              key={style}
              style={[
                styles.extraFilter,
                extraStyle === style && styles.selectedExtraFilter,
              ]}
              onPress={() => {
                setExtraStyle(style);
                setActiveTab('all');
              }}>
              <Text
                style={[
                  styles.extraFilterText,
                  extraStyle === style &&
                    styles.selectedExtraFilterText,
                ]}>
                {style}
              </Text>
            </TouchableOpacity>
          ))}
        </View> */}

      {filteredData.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.noMatch}>No Reciters Found</Text>
          <Text style={styles.emptyDescription}>
            Try another name or recitation style.
          </Text>
        </View>
      ) : (
        <FlatList
          keyExtractor={item => String(item.id)}
          data={filteredData}
          renderItem={renderItem}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          initialNumToRender={8}
        />
      )}
    </View>
  );
};

export default RecitersList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
  },

  // Header
  header: {
    height: 94,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DCDCDC',
  },

  backButton: {
    width: 42,
    height: 48,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },

  backArrow: {
    fontSize: 48,
    lineHeight: 50,
    color: '#262626',
    fontWeight: '300',
    marginTop: -5,
  },

  headerTitle: {
    position: 'absolute',
    left: 60,
    right: 60,
    textAlign: 'center',
    fontSize: 27,
    color: '#252525',
    fontFamily:
      Platform.OS === 'ios' ? 'Asul-Bold' : 'AsulBold',
    fontWeight: 'bold',
  },

  headerRight: {
    width: 42,
  },

  // Search
  searchBox: {
    height: 44,
    marginHorizontal: HORIZONTAL_PADDING,
    marginTop: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: BORDER,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  searchIcon: {
    width: 25,
    height: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
    fontSize: 13,
    color: Colors.white,
    fontFamily: 'Poppins-Medium',
  },

  filterButton: {
    width: 32,
    height: 34,
    justifyContent: 'center',
    alignItems: 'flex-end',
    gap: 4,
    paddingRight: 1,
  },

  filterLineLong: {
    width: 20,
    height: 1.5,
    backgroundColor: '#FFFFFF',
  },

  filterLineMedium: {
    width: 15,
    height: 1.5,
    backgroundColor: '#FFFFFF',
  },

  filterLineShort: {
    width: 8,
    height: 1.5,
    backgroundColor: '#FFFFFF',
    marginRight: 4,
  },

  // Tabs
  tabsContainer: {
    minHeight: 52,
    marginHorizontal: HORIZONTAL_PADDING,
    marginBottom: 10,
    padding: 5,
    borderRadius: 11,
    backgroundColor: LIGHT_PURPLE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  tab: {
    flex: 1,
    minWidth: 0,
    minHeight: 40,
    paddingHorizontal: 5,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },

  activeTab: {
    backgroundColor: PURPLE,
  },

  tabText: {
    flexShrink: 1,
    fontSize: 12,
    color: '#FFFFFF',
    fontFamily: 'Poppins-Medium',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  gridIcon: {
    width: 17,
    height: 17,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 2,
  },

  gridCell: {
    width: 7,
    height: 7,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },

  tabIcon: {
    fontSize: 24,
    lineHeight: 26,
    color: '#FFFFFF',
  },

  soundIcon: {
    fontSize: 20,
    color: '#FFFFFF',
  },

  // Additional filters
  extraFilters: {
    marginHorizontal: HORIZONTAL_PADDING,
    marginBottom: 10,
    padding: 8,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 7,
  },

  extraFilter: {
    borderWidth: 1,
    borderColor: Colors.wasilgreenborder,
    borderRadius: 18,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: Colors.wasilgreenthemecolorsecond,
  },

  selectedExtraFilter: {
    backgroundColor: Colors.white,
    borderColor: PURPLE,
  },

  extraFilterText: {
    fontSize: 11,
    color: Colors.white,
    fontFamily: 'Poppins-Medium',
  },

  selectedExtraFilterText: {
    color: Colors.wasilgreentext,
  },

  // Grid
  listContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 0,
    paddingBottom: 24,
  },

  columnWrapper: {
    justifyContent: 'space-between',
    gap: CARD_GAP,
  },
  backgroundWrapper: {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 0,
},

  // Reciter card
  card: {
    width: CARD_WIDTH,
    height: 220,
    marginBottom: 14,
    paddingHorizontal: 12,
    paddingTop: 16,
    paddingBottom: 48,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: BORDER,
    backgroundColor: Colors.wasilgreenthemecolor,
    position: 'relative',
  overflow: 'hidden',
  },

  topDecoration: {
    position: 'absolute',
    top: -26,
    left: -28,
    width: 112,
    height: 112,
  },

  bottomDecoration: {
    position: 'absolute',
    bottom: -33,
    right: -25,
    width: 100,
    height: 100,
  },

  decorCircle: {
    position: 'absolute',
    top: 12,
    left: 12,
    right: 12,
    bottom: 12,
    borderWidth: 1,
    borderColor: '#E7DEFF',
    borderRadius: 50,
  },

  decorDiamond: {
    position: 'absolute',
    top: 25,
    left: 25,
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: '#E7DEFF',
    transform: [{rotate: '45deg'}],
  },

  badge: {
    position: 'absolute',
    zIndex: 2,
    top: 9,
    right: 8,
    maxWidth: '90%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 20,
    backgroundColor: Colors.wasilgreenthemecolorfourth,
  },

  badgeIcon: {
    top:Platform.OS==='ios'?3 : 0,
    marginRight: 3,
  },

  badgeText: {
    flexShrink: 1,
    color: Colors.white,
    fontSize: 9,
    top:Platform.OS==='ios'?0 : 0.5,
    left:1,
    fontFamily: 'Poppins-Medium',
  },

  avatarWrapper: {
    width: 90,
    height: 90,
    alignSelf: 'flex-start',
    marginTop: 0,
    marginBottom: 9,
    borderRadius: 45,
    overflow: 'hidden',
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  avatar: {
    width: '100%',
    height: '100%',
  },

  name: {
    minHeight: 42,
    fontSize: 16,
    lineHeight: 19,
    color: Colors.white,
    fontWeight: 'bold',
    fontFamily:
      Platform.OS === 'ios' ? 'Asul-Bold' : 'AsulBold',
    textAlign: 'left',
  },

  description: {
    marginTop: 3,
    width:"85%",
    fontSize: 9,
    lineHeight: 15,
    color: Colors.white,
    fontFamily: 'Poppins-Medium',

    
  },

  arrowButton: {
    position: 'absolute',
    right: 8,
    bottom: 5,
    width: 26,
    height: 26,
    borderRadius: 18,
    backgroundColor: Colors.wasilgreenthemecolorfifth,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 3,
    elevation: 2,
  },

  arrowText: {
    color: Colors.black,
    fontSize: 24,
    lineHeight: 35,
    fontWeight: '300',
    bottom:6,
    left:1
  },

  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 60,
  },

  noMatch: {
    fontSize: 16,
    color: '#FFFFFF',
    fontFamily: 'Poppins-Medium',
  },

  emptyDescription: {
    marginTop: 6,
    fontSize: 12,
    color: Colors.white,
    fontFamily: 'Poppins-Medium',
  },
});
