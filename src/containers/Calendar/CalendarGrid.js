
import React from 'react';
import { View, StyleSheet } from 'react-native';

import DayCell from './DayCell';

import {
  isFriday,
  isToday,
  getIslamicEvent,
} from './calendarUtils';

import { Colors } from '../../theme';

const CalendarGrid = ({ data = [] }) => (
  <View style={styles.grid}>
    {data.map((item, index) => {

      if (item.empty) {
        return (
          <View
            key={item.id || `empty-${index}`}
            style={styles.column}
          />
        );
      }

      const event = getIslamicEvent(
        item.hijriDate,
        item.hijriMonthNumber
      );

      return (
        <View
          key={item.gregorianDate}
          style={styles.column}
        >
          <DayCell
            item={item}
            isToday={isToday(item.gregorianDate)}
            isFriday={isFriday(item.weekday)}
            event={event}
          />
        </View>
      );
    })}
  </View>
);

export default CalendarGrid;

const styles = StyleSheet.create({
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 5,
    backgroundColor: Colors.intermediate1,
  },

  column: {
    width: `${100 / 7}%`,
  },
});
