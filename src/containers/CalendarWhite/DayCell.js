
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const COLORS = {
  purple: '#6650A4',
  green: '#4CAF50',
  yellow: '#FFB800',
  blue: '#2196F3',
};

const DayCell = ({ item, isToday, isFriday, event }) => {
  const isImportantDay =
    event === 'Eid ul Fitr' ||
    event === 'Eid ul Adha';

  const dotColor = isImportantDay
    ? COLORS.yellow
    : event
      ? COLORS.green
      : isFriday
        ? COLORS.purple
        : null;

  return (
    <View style={styles.wrapper}>
      <View
        style={[
          styles.cell,
          isToday && styles.today,
        ]}
      >
        <View style={styles.dateRow}>
          <Text
            style={[
              styles.greg,
              isToday && styles.todayGregorian,
            ]}
          >
            {item.day}
          </Text>

          <Text style={styles.hijri}>
            {item.hijriDate}
          </Text>
        </View>

        <View style={styles.indicatorArea}>
          {dotColor && (
            <View
              style={[
                styles.dot,
                { backgroundColor: dotColor },
              ]}
            />
          )}
        </View>
      </View>
    </View>
  );
};

export default DayCell;

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    height: 84,
    paddingHorizontal: 2,
    paddingVertical: 2,
  },
  cell: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: 'transparent',
    paddingHorizontal: 5,
    paddingTop: 8,
  },
  today: {
    backgroundColor: '#E8F5E9',
    borderColor: COLORS.green,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  greg: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222222',
  },
  todayGregorian: {
    fontWeight: '800',
  },
  hijri: {
    fontSize: 10,
    color: '#9CA4B4',
    marginTop: 2,
  },
  indicatorArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
});
