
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

const PURPLE = '#6650A4';
const GREEN = '#4CAF50';

const CalendarScreenWhite = () => {
  const today = new Date();

  const [month, setMonth] = useState(today.getMonth() + 1);
  const [year, setYear] = useState(today.getFullYear());
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hijriMonthName, setHijriMonthName] = useState('');
  const [hijriYear, setHijriYear] = useState('');

  const loadCalendar = useCallback(async () => {
    setLoading(true);

    try {
      const res = await getMonthlyCalendar(year, month);

      if (res?.length) {
        // Use the first day of the displayed Gregorian month.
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
    } finally {
      setLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    loadCalendar();
  }, [loadCalendar]);

  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear(previous => previous + 1);
    } else {
      setMonth(previous => previous + 1);
    }
  };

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
        backgroundColor="#F5F1FC"
        barStyle="dark-content"
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <CalendarHeader
          month={month}
          year={year}
          hijriMonth={hijriMonthName}
          hijriYear={hijriYear}
          onNext={nextMonth}
          onPrev={prevMonth}
        />

        <View style={styles.calendarSection}>
          <WeekHeader />

          {loading ? (
            <ActivityIndicator
              size="large"
              color={PURPLE}
              style={styles.loader}
            />
          ) : (
            <CalendarGrid data={data} />
          )}

          <View style={styles.legend}>
            <Legend color={GREEN} label="Islamic Event" />
            <Legend color={PURPLE} label="Friday" />
            <Legend color="#FFB800" label="Important Day" />
            <Legend color="#2196F3" label="My Reminder" />
          </View>
        </View>

        <View style={styles.infoRow}>
          <View style={styles.infoCard}>
            <Text style={styles.cardHeading}>Selected Day</Text>
            <Text style={styles.cardDescription}>
              Explore the Hijri date and Islamic events for the
              selected day.
            </Text>
            <Text style={styles.eventText}>
              May Allah bless your day
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.cardHeading}>Prayer Times</Text>
            <Text style={styles.location}>📍 Your city</Text>

            {[
              ['Fajr', '—'],
              ['Dhuhr', '—'],
              ['Asr', '—'],
              ['Maghrib', '—'],
              ['Isha', '—'],
            ].map(([name, time]) => (
              <View key={name} style={styles.prayerRow}>
                <Text style={styles.prayerName}>{name}</Text>
                <Text style={styles.prayerTime}>{time}</Text>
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

const Legend = ({ color, label }) => (
  <View style={styles.legendItem}>
    <View style={[styles.legendDot, { backgroundColor: color }]} />
    <Text style={styles.legendText}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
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
    color: '#858A99',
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
    borderColor: '#EAEAF5',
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
    color: GREEN,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 14,
  },
  location: {
    color: PURPLE,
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
  upcomingHeader: {
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  upcomingTitle: {
    color: '#202027',
    fontSize: 21,
    fontWeight: '700',
  },
  viewAll: {
    color: PURPLE,
    fontSize: 15,
    fontWeight: '600',
  },
  upcomingCard: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: '#EAEAF5',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  eventIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: PURPLE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  eventIconText: {
    color: '#FFFFFF',
    fontSize: 28,
  },
  eventDetails: {
    flex: 1,
  },
  eventTitle: {
    color: '#202027',
    fontSize: 15,
    fontWeight: '700',
  },
  eventDate: {
    color: '#858A99',
    fontSize: 12,
    marginTop: 5,
  },
});

export default CalendarScreenWhite;
