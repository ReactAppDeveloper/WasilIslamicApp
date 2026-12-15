
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../../theme';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const WeekHeader = () => (
  <View style={styles.container}>
    {days.map(day => (
      <View key={day} style={styles.column}>
        <Text style={styles.day}>{day}</Text>
      </View>
    ))}
  </View>
);

export default WeekHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 8,
    backgroundColor: Colors.wasilgreenthemecolor,
  },

  column: {
    width: `${100 / 7}%`,
    alignItems: 'center',
    justifyContent: 'center',
    height: 35,
  },

  day: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.white,
  },
});
