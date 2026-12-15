
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { getGregorianMonthName } from './calendarUtils';
import { Colors } from '../../theme';

const BLUE = Colors.intermediate1;
const DARK_BLUE = '#1769AA';
const LIGHT_BLUE = '#E3F2FD';

const CalendarHeader = ({
  month,
  year,
  hijriMonth,
  hijriYear,
  onNext,
  onPrev,
  onBack,
}) => {

  const gregorianName = getGregorianMonthName(month);
  const today = new Date();

  const todayGregorian = today.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const weekday = today.toLocaleDateString('en-US', {
    weekday: 'long',
  });

  return (
    <View style={styles.container}>

      {/* Today's Date Card */}
      <View style={styles.dateCard}>

        <View style={styles.dateContent}>

          <Text style={styles.weekday}>
            {weekday}
          </Text>

          <Text style={styles.gregorianDate}>
            {todayGregorian}
          </Text>

          <Text style={styles.hijriDate}>
            {hijriMonth || 'Hijri date'} {hijriYear}
          </Text>

          <Text style={styles.message}>
            May Allah accept our good deeds.
          </Text>

        </View>

        {/* Mosque Area */}
        <View style={styles.mosqueArea}>

          <Text style={styles.mosque}>
            ☾
          </Text>

          <Text style={styles.mosqueEmoji}>
            🕌
          </Text>

        </View>

      </View>

      {/* Month Selector */}
      <View style={styles.monthRow}>

        <View style={styles.monthLabels}>

          <Text style={styles.monthTitle}>
            {gregorianName} {year}
          </Text>

          <Text style={styles.monthSubtitle}>
            {hijriMonth || 'Hijri'} {hijriYear} Hijri
          </Text>

        </View>

        {/* Navigation Buttons */}
        <View style={styles.navButtons}>

          <TouchableOpacity
            onPress={onPrev}
            style={styles.navButton}
            activeOpacity={0.7}
            accessibilityLabel="Previous month"
          >
            <Text style={styles.navArrow}>
              ‹
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onNext}
            style={styles.navButton}
            activeOpacity={0.7}
            accessibilityLabel="Next month"
          >
            <Text style={styles.navArrow}>
              ›
            </Text>
          </TouchableOpacity>

        </View>

      </View>

    </View>
  );
};

export default CalendarHeader;

const styles = StyleSheet.create({

  container: {
    backgroundColor: BLUE,
    paddingTop: 1,
  },

  dateCard: {
    marginHorizontal: 18,
    marginTop: 24,
    marginBottom: 30,
    minHeight: 190,
    backgroundColor: LIGHT_BLUE,
    borderColor: '#BBDEFB',
    borderWidth: 1.5,
    borderRadius: 20,
    flexDirection: 'row',
    overflow: 'hidden',
  },

  dateContent: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 18,
    justifyContent: 'center',
  },

  weekday: {
    fontSize: 17,
    fontWeight: '700',
    color: DARK_BLUE,
    marginBottom: 6,
  },

  gregorianDate: {
    color: '#222222',
    fontSize: 25,
    fontWeight: '800',
  },

  hijriDate: {
    color: DARK_BLUE,
    fontSize: 17,
    fontWeight: '600',
    marginTop: 7,
  },

  message: {
    color: '#66636C',
    fontSize: 12,
    marginTop: 16,
  },

  mosqueArea: {
    width: 72,
    backgroundColor: '#D1E8FA',
    alignItems: 'center',
    justifyContent: 'center',
  },

  mosque: {
    color: DARK_BLUE,
    fontSize: 25,
  },

  mosqueEmoji: {
    fontSize: 38,
    marginTop: 8,
  },

  monthRow: {
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  monthLabels: {
    flex: 1,
  },

  monthTitle: {
    color: Colors.white,
    fontSize: 23,
    fontWeight: '800',
  },

  monthSubtitle: {
    color: '#E3F2FD',
    fontSize: 14,
    marginTop: 7,
  },

  navButtons: {
    flexDirection: 'row',
    gap: 10,
    marginLeft: 8,
  },

  navButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1.5,
    borderColor: '#BBDEFB',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  navArrow: {
    fontSize: 32,
    lineHeight: 35,
    color: DARK_BLUE,
    fontWeight: '600',
  },

});
