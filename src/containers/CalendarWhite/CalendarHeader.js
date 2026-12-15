
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { getGregorianMonthName } from './calendarUtils';

const PURPLE = '#7150B8';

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
    <View>
    

      {/* Today's date card */}
      <View style={styles.dateCard}>
        <View style={styles.dateContent}>
          <Text style={styles.weekday}>{weekday}</Text>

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

        <View style={styles.mosqueArea}>
          <Text style={styles.mosque}>☾</Text>
          <Text style={styles.mosqueEmoji}>🕌</Text>
        </View>
      </View>

      {/* Month selector */}
      <View style={styles.monthRow}>
        <View style={styles.monthLabels}>
          <Text style={styles.monthTitle}>
            {gregorianName} {year}
          </Text>

          <Text style={styles.monthSubtitle}>
            {hijriMonth || 'Hijri'} {hijriYear} Hijri
          </Text>
        </View>

        <View style={styles.navButtons}>
          <TouchableOpacity
            onPress={onPrev}
            style={styles.navButton}
            accessibilityLabel="Previous month"
          >
            <Text style={styles.navArrow}>‹</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onNext}
            style={styles.navButton}
            accessibilityLabel="Next month"
          >
            <Text style={styles.navArrow}>›</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  topBar: {
    minHeight: 76,
    backgroundColor: '#F5F1FC',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE8FA',
  },
  backButton: {
    width: 36,
    height: 42,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 40,
    lineHeight: 42,
    color: '#24242A',
  },
  pageTitle: {
    color: '#24242A',
    fontSize: 23,
    fontWeight: '800',
  },
  rightSpace: {
    width: 36,
  },
  dateCard: {
    marginHorizontal: 18,
    marginTop: 24,
    marginBottom: 30,
    minHeight: 190,
    backgroundColor: '#F6F2FC',
    borderColor: '#E1D3FF',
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
    color: PURPLE,
    marginBottom: 6,
  },
  gregorianDate: {
    color: '#222222',
    fontSize: 25,
    fontWeight: '800',
  },
  hijriDate: {
    color: PURPLE,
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
    backgroundColor: '#EEE7FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mosque: {
    color: PURPLE,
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
    color: '#202027',
    fontSize: 23,
    fontWeight: '800',
  },
  monthSubtitle: {
    color: '#858A99',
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
    borderColor: '#EAEAF5',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navArrow: {
    fontSize: 32,
    lineHeight: 35,
    color: '#24242A',
    fontWeight: '600',
  },
});

export default CalendarHeader;
