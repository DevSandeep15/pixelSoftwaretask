import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { s, vs, ms } from 'react-native-size-matters';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';
import { Eye, CreditCard, Banknote } from 'lucide-react-native';
import CustomButton from './CustomButton';

interface HeaderCardProps {
  userId: string;
  userName: string;
  balance: number;
}

const HeaderCard: React.FC<HeaderCardProps> = ({ userId, userName, balance }) => {
  const formattedBalance = balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const [main, decimal] = formattedBalance.split('.');

  return (
    <View style={styles.container}>
      <Text style={styles.userId}>{userId}</Text>
      <Text style={styles.greeting}>
        Good Morning,{"\n"}
        <Text style={styles.userName}>{userName} 👋</Text>
      </Text>

      <View style={styles.tabContainer}>
        <CustomButton
          title="Accounts"
          onPress={() => { }}
          style={[styles.tab, { marginRight: s(12) }]}
        />
        <CustomButton
          title="Wallet"
          variant="outline"
          onPress={() => { }}
          style={styles.tab}
          backgroundColor="transparent"
          borderColor="#7B61FF33"
          textColor={Colors.primary}
        />
      </View>

      <View style={styles.balanceContainer}>
        <View style={styles.balanceHeader}>
          <Eye size={ms(18)} color={Colors.primary} />
          <Text style={styles.balanceLabel}> Your Accounts Balance</Text>
        </View>
        <Text style={styles.balanceAmount}>
          <Text style={styles.balanceSymbol}>$</Text>
          {main}
          <Text style={styles.balanceDecimal}>.{decimal}</Text>
        </Text>
      </View>

      <TouchableOpacity style={styles.withdrawalCard} activeOpacity={0.8}>
        <View style={styles.withdrawalIconContainer}>
          <Banknote size={ms(18)} color={Colors.primary} />
        </View>
        <Text style={styles.withdrawalText}>Withdrawal</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: s(24),
    paddingTop: vs(5),
    paddingBottom: vs(15),
  },
  userId: {
    ...Typography.small,
    fontSize: ms(13),
    fontWeight: '600',
    marginBottom: vs(8),
    color: '#333',
    opacity: 0.9,
  },
  greeting: {
    ...Typography.h1,
    fontSize: ms(30),
    lineHeight: vs(30),
    marginBottom: vs(20),
    color: '#1A1A1A',
  },
  userName: {
    fontWeight: '700',
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: vs(25),
  },
  tab: {
    flex: 1,
    height: vs(38),
  },
  balanceContainer: {
    marginBottom: vs(10),
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: vs(10),
  },
  balanceLabel: {
    ...Typography.caption,
    fontSize: ms(13),
    color: '#444',
    fontWeight: '500',
  },
  balanceAmount: {
    ...Typography.balance,
    fontSize: ms(30),
    color: '#1A1A1A',
  },
  balanceSymbol: {
    fontSize: ms(34),
    fontWeight: '700',
  },
  balanceDecimal: {
    color: '#C4C4C4',
    fontSize: ms(34),
    fontWeight: '600',
  },
  withdrawalCard: {
    backgroundColor: '#FFFFFFCC',
    flexDirection: 'row',
    alignItems: 'center',
    padding: ms(5),
    borderRadius: ms(50),
    borderWidth: 1,
    borderColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 15,
    elevation: 3,
  },
  withdrawalIconContainer: {
    backgroundColor: '#E8E6FF',
    width: ms(42),
    height: ms(42),
    borderRadius: ms(25),
    marginRight: s(15),
    justifyContent: 'center',
    alignItems: 'center',
  },
  withdrawalText: {
    ...Typography.body,
    fontWeight: '500',
    fontSize: ms(15),
    color: '#1A1A1A',
  },
});

export default HeaderCard;
