import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { vs, ms } from 'react-native-size-matters';
import { Typography } from '../theme/typography';
import { SearchX } from 'lucide-react-native';

const EmptyState = () => {
  return (
    <View style={styles.container}>
      <View style={styles.iconCircle}>
        <SearchX size={ms(80)} color="#A0A0A0" />
      </View>
      <Text style={styles.text}>No Data Found</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: vs(100),
  },
  iconCircle: {
    width: ms(160),
    height: ms(160),
    borderRadius: ms(80),
    backgroundColor: '#F3F2FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: vs(25),
  },
  image: {
    width: ms(110),
    height: ms(110),
  },
  text: {
    ...Typography.h2,
    fontWeight: 'bold',
    color: '#000',
    fontSize: ms(20),
  },
});

export default EmptyState;
