import { TextStyle } from 'react-native';
import { s, ms, vs } from 'react-native-size-matters';

export const Typography: { [key: string]: TextStyle } = {
  h1: {
    fontSize: ms(28),
    fontWeight: '700',
    color: '#000000',
    lineHeight: vs(34),
  },
  h2: {
    fontSize: ms(22),
    fontWeight: '700',
    color: '#000000',
  },
  h3: {
    fontSize: ms(18),
    fontWeight: '600',
    color: '#000000',
  },
  body: {
    fontSize: ms(16),
    color: '#000000',
  },
  caption: {
    fontSize: ms(14),
    color: '#666666',
  },
  small: {
    fontSize: ms(12),
    color: '#666666',
  },
  balance: {
    fontSize: ms(36),
    fontWeight: '700',
    color: '#000000',
  },
  button: {
    fontSize: ms(15),
    fontWeight: '600',
    color: '#FFFFFF',
  },
};
