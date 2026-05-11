import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  StatusBar,
  RefreshControl,
  Dimensions,
  Animated,
} from 'react-native';

import { FlashList } from '@shopify/flash-list';
import { ChevronUp, ChevronDown } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Svg, { Path } from 'react-native-svg';
import { s, vs, ms, scale } from 'react-native-size-matters';


import { useProducts } from '../hooks/useProducts';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import HeaderCard from '../components/HeaderCard';
import TransactionItem from '../components/TransactionItem';
import EmptyState from '../components/EmptyState';
import ShimmerLoader from '../components/ShimmerLoader';
import CustomButton from '../components/CustomButton';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const W = SCREEN_WIDTH;

const HEADER_MAX_HEIGHT = vs(320);
const HEADER_MIN_HEIGHT = vs(0);
const COLLAPSE_SCROLL = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT;

const ARCH_H = vs(26);

const ARCH_PATH = `
  M ${W * 0.5} 0
  C ${W * 0.67} 0, ${W} ${ARCH_H * 0.55}, ${W} ${ARCH_H}
  L 0 ${ARCH_H}
  C 0 ${ARCH_H * 0.55}, ${W * 0.33} 0, ${W * 0.5} 0
  Z
`;

interface ArchProps {
  arrowRotate: Animated.AnimatedInterpolation<string>;
  onToggle: () => void;
}

const ArchCurve: React.FC<ArchProps> = ({ arrowRotate, onToggle }) => (
  <View style={styles.archOuter}>
    <Svg width={W} height={ARCH_H} style={styles.archSvg}>
      <Path d={ARCH_PATH} fill="#FFFFFF" />
    </Svg>

    <View style={styles.archArrowAnchor} pointerEvents="box-none">
      <TouchableOpacity
        onPress={onToggle}
        activeOpacity={0.6}
        hitSlop={{ top: scale(14), bottom: scale(14), left: scale(44), right: scale(44) }}
      >
        <Animated.View style={{ transform: [{ rotate: arrowRotate }] }}>
          <ChevronUp size={ms(22)} color="#555" strokeWidth={2.5} />
        </Animated.View>
      </TouchableOpacity>
    </View>
  </View>
);


const DashboardScreen = () => {
  const insets = useSafeAreaInsets();

  const user = {
    id: '1072417807',
    name: 'Steve',
    balance: 13541.35
  };

  const { id, name, balance } = user;
  const { data: products, isLoading, isError, refetch } = useProducts();
  const [refreshing, setRefreshing] = useState(false);
  const listRef = useRef<any>(null);
  const scrollYRef = useRef(0);

  const scrollY = useRef(new Animated.Value(0)).current;

  const [visibleCount, setVisibleCount] = useState(5);
  const visibleProducts = products?.slice(0, visibleCount) || [];

  const loadMore = () => {
    if (products && visibleCount < products.length) {
      setVisibleCount(prev => prev + 5);
    }
  };

  React.useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      scrollYRef.current = value;
    });
    return () => scrollY.removeListener(listener);
  }, [scrollY]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  }, [refetch]);

  const scrollProgress = scrollY.interpolate({
    inputRange: [0, COLLAPSE_SCROLL],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const headerHeight = scrollProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [HEADER_MAX_HEIGHT + insets.top, HEADER_MIN_HEIGHT + insets.top],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollProgress.interpolate({
    inputRange: [0, 0.5],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const arrowRotate = scrollProgress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const archOpacity = scrollProgress.interpolate({
    inputRange: [0, 0.3],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  const archContainerHeight = scrollProgress.interpolate({
    inputRange: [0, 0.3],
    outputRange: [ARCH_H, 0],
    extrapolate: 'clamp',
  });

  const collapsedArrowOpacity = scrollProgress.interpolate({
    inputRange: [0.6, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const backdropTop = scrollProgress.interpolate({
    inputRange: [0, 1],
    outputRange: [HEADER_MAX_HEIGHT + insets.top + ARCH_H, 0],
    extrapolate: 'clamp',
  });

  const toggleHeader = () => {
    const isCollapsed = scrollYRef.current > COLLAPSE_SCROLL / 2;
    listRef.current?.scrollToOffset({
      offset: isCollapsed ? 0 : COLLAPSE_SCROLL,
      animated: true,
    });
  };

  const ListHeader = useCallback(() => (
    <>
      <Animated.View
        style={{
          height: archContainerHeight,
          opacity: archOpacity,
          overflow: 'hidden',
        }}
      >
        <ArchCurve arrowRotate={arrowRotate} onToggle={toggleHeader} />
      </Animated.View>

      <View style={styles.whiteSection}>
        <View style={styles.listHeaderRow}>
          <Text style={styles.listTitle}>Recent Transactions</Text>
          <CustomButton
            title="View All"
            onPress={() => { }}
            variant="outline"
            style={styles.viewAllButton}
            textStyle={styles.viewAllText}
            backgroundColor="transparent"
            borderColor="transparent"
          />
        </View>
      </View>
    </>
  ), [archContainerHeight, archOpacity, arrowRotate, toggleHeader]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      <LinearGradient
        colors={['#DDDAF0', '#E4E2F5', '#ECEBF8']}
        style={StyleSheet.absoluteFill}
      />

      {/* White backdrop that moves up to cover the gradient on collapse */}
      <Animated.View style={[StyleSheet.absoluteFill, styles.whiteBackdrop, { top: backdropTop }]} />

      <Animated.View style={[styles.header, { height: headerHeight }]}>
        <Animated.View style={{ paddingTop: insets.top, opacity: headerOpacity }}>
          <HeaderCard userId={id} userName={name} balance={balance} />
        </Animated.View>
      </Animated.View>

      <Animated.View
        style={[
          styles.fixedCollapseArrow,
          { top: insets.top + vs(6), opacity: collapsedArrowOpacity },
        ]}
        pointerEvents="box-none"
      >
        <TouchableOpacity
          onPress={toggleHeader}
          activeOpacity={0.6}
          hitSlop={{ top: scale(16), bottom: scale(16), left: scale(50), right: scale(50) }}
        >
          <ChevronDown size={ms(22)} color="#555" strokeWidth={2.5} />
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.listContainer}>
        <FlashList
          {...({
            ref: listRef,
            data: visibleProducts,
            renderItem: ({ item }: any) => <TransactionItem item={item} />,
            keyExtractor: (item: any) => item.id.toString(),
            estimatedItemSize: ms(80),
            onEndReached: loadMore,
            onEndReachedThreshold: 0.5,
            ListHeaderComponent: ListHeader,
            ListEmptyComponent: isLoading
              ? <View style={styles.loaderWrap}><ShimmerLoader /></View>
              : (isError || !products?.length) ? <EmptyState /> : null,
            contentContainerStyle: {
              paddingTop: HEADER_MAX_HEIGHT + insets.top,
              paddingBottom: vs(40),
              minHeight: SCREEN_HEIGHT + COLLAPSE_SCROLL,
            },
            onScroll: Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: false }
            ),
            scrollEventThrottle: 16,
            refreshControl: (
              <RefreshControl
                refreshing={refreshing}
                onRefresh={onRefresh}
                progressViewOffset={HEADER_MAX_HEIGHT + insets.top}
                tintColor={Colors.primary}
              />
            ),
          } as any)}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  whiteBackdrop: {
    backgroundColor: '#FFFFFF',
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    zIndex: 10,
    backgroundColor: 'transparent',
  },
  listContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  loaderWrap: {
    backgroundColor: '#FFFFFF',
    paddingTop: vs(20),
  },
  archOuter: {
    width: W,
    height: ARCH_H,
    position: 'relative',
    backgroundColor: 'transparent',
  },
  archSvg: {
    position: 'absolute',
    top: scale(5),
    left: 0,
  },
  archArrowAnchor: {
    position: 'absolute',
    top: scale(5),
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingTop: vs(2),
  },
  whiteSection: {
    backgroundColor: '#FFFFFF',
    paddingTop: vs(14),
    paddingHorizontal: s(20),
    paddingBottom: vs(8),
  },
  listHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: vs(6),
  },
  listTitle: {
    ...Typography.h3,
    color: '#1A1A1A',
    fontWeight: '700',
    fontSize: ms(15),
  },
  viewAllText: {
    color: '#2B1464',
    fontWeight: '700',
    fontSize: ms(14),
  },
  viewAllButton: {
    paddingVertical: 0,
    paddingHorizontal: 0,
    minHeight: 0,
  },
  fixedCollapseArrow: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 100,
  },
});

export default DashboardScreen;
