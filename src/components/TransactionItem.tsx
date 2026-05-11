import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { s, vs, ms } from 'react-native-size-matters';
import { Product } from '../api/productService';
import { Typography } from '../theme/typography';
import { Send, Wallet, Percent, ArrowUpRight, ArrowDownLeft } from 'lucide-react-native';

interface TransactionItemProps {
  item: Product;
}
const TransactionItem: React.FC<TransactionItemProps> = ({ item }) => {
  const isNegative = item.price > 50; // Random logic for demo: price > 50 is negative
  
  const getIcon = () => {
    if (item.category === 'beauty') return <Percent size={ms(20)} color="#7B61FF" />;
    if (item.category === 'fragrances') return <Wallet size={ms(20)} color="#7B61FF" />;
    return <Send size={ms(20)} color="#7B61FF" />;
  };

  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        {getIcon()}
      </View>
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.date}>23/03/2023 | 1:20 PM</Text>
      </View>
      <View style={styles.amountContainer}>
        <Text style={[styles.amount, { color: isNegative ? '#FF4D4D' : '#00BFA5' }]}>
          {isNegative ? '-' : '+'}${item.price.toFixed(2)}
        </Text>
        <Text style={styles.currency}>30.00USDT</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: s(20),
    marginVertical: vs(6),
    padding: ms(12),
    borderRadius: ms(24),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
  },
  iconCircle: {
    width: ms(44),
    height: ms(44),
    borderRadius: ms(22),
    backgroundColor: '#F1F0FF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    marginLeft: s(12),
  },
  title: {
    ...Typography.body,
    fontWeight: '700',
    fontSize: ms(15),
    color: '#1A1A1A',
  },
  date: {
    ...Typography.small,
    color: '#A0A0A0',
    marginTop: vs(2),
    fontSize: ms(11),
    fontWeight: '500',
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  amount: {
    ...Typography.body,
    fontWeight: '800',
    fontSize: ms(14),
  },
  currency: {
    ...Typography.small,
    color: '#888',
    marginTop: vs(2),
    fontSize: ms(11),
    fontWeight: '600',
  },
});

export default TransactionItem;
