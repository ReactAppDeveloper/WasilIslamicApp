
import React, { useEffect, useState, useCallback } from 'react';

import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  StatusBar,
  StyleSheet,
} from 'react-native';

import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import WeekHeader from './WeekHeader';

import { Colors } from '../../theme';
import { getMonthlyCalendar } from './calendarService';
import { formatCalendarData } from './calendarUtils';

const BLUE = Colors.intermediate1;
const DARK_BLUE = '#1769AA';
const GREEN = '#219653';
const YELLOW = '#FFB800';
const EVENT_BLUE = '#2196F3';

const CalendarScreenBlue = () => {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const [hijriMonthName, setHijriMonthName] = useState('');
  const [hijriYear, setHijriYear] = useState('');

  // Load Calendar Data
  const loadCalendar = useCallback(async () => {
    setLoading(true);

    try {
      const res = await getMonthlyCalendar(year, month);

      if (res?.length) {
        const firstItem = res[0];

        setHijriMonthName(firstItem.date.hijri.month.en);
        setHijriYear(firstItem.date.hijri.year);
      } else {
        setHijriMonthName('');
        setHijriYear('');
      }

      setData(formatCalendarData(res || []));
    } catch (error) {
      console.error('Failed to load calendar:', error);

      setData([]);
      setHijriMonthName('');
      setHijriYear('');
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    loadCalendar();
  }, [loadCalendar]);

  // Next Month
  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear(previous => previous + 1);
    } else {
      setMonth(previous => previous + 1);
    }
  };

  // Previous Month
  const prevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear(previous => previous - 1);
    } else {
      setMonth(previous => previous - 1);
    }
  };

  return (
    <View style={styles.screen}>

      <StatusBar
        backgroundColor={BLUE}
        barStyle="light-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* Calendar Header */}
        <CalendarHeader
          month={month}
          year={year}
          hijriMonth={hijriMonthName}
          hijriYear={hijriYear}
          onNext={nextMonth}
          onPrev={prevMonth}
        />

        {/* Calendar Section */}
        <View style={styles.calendarSection}>

          <WeekHeader />

          {loading ? (
            <ActivityIndicator
              size="large"
              color={DARK_BLUE}
              style={styles.loader}
            />
          ) : (
            <CalendarGrid data={data} />
          )}

          {/* Calendar Legend */}
          <View style={styles.legend}>

            <Legend
              color={DARK_BLUE}
              label="Islamic Event"
            />

            <Legend
              color={GREEN}
              label="Friday"
            />

            <Legend
              color={YELLOW}
              label="Important Day"
            />

            <Legend
              color={EVENT_BLUE}
              label="My Reminder"
            />

          </View>

        </View>

        {/* Information Cards */}
        <View style={styles.infoRow}>

          {/* Selected Day */}
          <View style={styles.infoCard}>

            <Text style={styles.cardHeading}>
              Selected Day
            </Text>

            <Text style={styles.cardDescription}>
              Explore the Hijri date and Islamic events for the
              selected day.
            </Text>

            <Text style={styles.eventText}>
              May Allah bless your day
            </Text>

          </View>

          {/* Prayer Times */}
          <View style={styles.infoCard}>

            <Text style={styles.cardHeading}>
              Prayer Times
            </Text>

            <Text style={styles.location}>
              📍 Your city
            </Text>

            {[
              ['Fajr', '—'],
              ['Dhuhr', '—'],
              ['Asr', '—'],
              ['Maghrib', '—'],
              ['Isha', '—'],
            ].map(([name, time]) => (
              <View key={name} style={styles.prayerRow}>

                <Text style={styles.prayerName}>
                  {name}
                </Text>

                <Text style={styles.prayerTime}>
                  {time}
                </Text>

              </View>
            ))}

            <Text style={styles.prayerNote}>
              Connect your prayer-time data to show actual times.
            </Text>

          </View>

        </View>

      </ScrollView>

    </View>
  );
};

// Calendar Legend Component
const Legend = ({ color, label }) => (
  <View style={styles.legendItem}>

    <View
      style={[
        styles.legendDot,
        { backgroundColor: color },
      ]}
    />

    <Text style={styles.legendText}>
      {label}
    </Text>

  </View>
);

// Styles
const styles = StyleSheet.create({

  screen: {
    flex: 1,
    backgroundColor: BLUE,
  },

  content: {
    paddingBottom: 32,
  },

  calendarSection: {
    paddingHorizontal: 16,
    marginTop: 12,
  },

  loader: {
    marginVertical: 45,
  },

  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 26,
    marginBottom: 24,
    gap: 12,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  legendDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },

  legendText: {
    fontSize: 11,
    color: '#FFFFFF',
  },

  infoRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
    marginTop: 10,
  },

  infoCard: {
    flex: 1,
    minWidth: 0,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D7EBDD',
    borderRadius: 24,
    padding: 14,
  },

  cardHeading: {
    color: '#202027',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },

  cardDescription: {
    color: '#858A99',
    fontSize: 12,
    lineHeight: 18,
  },

  eventText: {
    color: DARK_BLUE,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 14,
  },

  location: {
    color: DARK_BLUE,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 10,
  },

  prayerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 5,
    gap: 4,
  },

  prayerName: {
    color: '#33333B',
    fontSize: 12,
  },

  prayerTime: {
    color: '#202027',
    fontSize: 12,
    fontWeight: '700',
  },

  prayerNote: {
    color: '#858A99',
    fontSize: 10,
    marginTop: 8,
    lineHeight: 15,
  },

});

export default CalendarScreenBlue;
