import React, { useEffect } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { ms, s, scale, vs } from 'react-native-size-matters';

const ShimmerLoader = () => {
  const animatedValue = new Animated.Value(0);

  useEffect(() => {
    Animated.loop(
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
  }, []);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 400],
  });

  const ShimmerItem = () => (
    <View style={styles.itemContainer}>
      <View style={styles.circle} />
      <View style={styles.content}>
        <View style={styles.lineLong} />
        <View style={styles.lineShort} />
      </View>
      <View style={styles.amount} />
    </View>
  );

  return (
    <View style={styles.container}>
      {[1, 2, 3, 4, 5].map((i) => (
        <ShimmerItem key={i} />
      ))}
      <Animated.View
        style={[
          styles.shimmerOverlay,
          { transform: [{ translateX }] },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: scale(18),
    overflow: 'hidden',
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(20),
    opacity: 0.1,
  },
  circle: {
    width: ms(45),
    height: ms(45),
    borderRadius: ms(22.5),
    backgroundColor: '#000',
  },
  content: {
    flex: 1,
    marginLeft: s(15),
  },
  lineLong: {
    height: vs(15),
    backgroundColor: '#000',
    borderRadius: ms(5),
    width: '80%',
    marginBottom: vs(10),
  },
  lineShort: {
    height: vs(12),
    backgroundColor: '#000',
    borderRadius: ms(5),
    width: '50%',
  },
  amount: {
    width: s(60),
    height: vs(20),
    backgroundColor: '#000',
    borderRadius: ms(5),
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255,255,255,0.3)',
    width: s(100),
    transform: [{ rotate: '20deg' }],
  },
});

export default ShimmerLoader;
