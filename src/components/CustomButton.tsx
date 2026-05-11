import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
  StyleProp,
} from 'react-native';
import { LucideIcon } from 'lucide-react-native';
import { ms, s, vs } from 'react-native-size-matters';
import { Colors } from '../theme/colors';
import { Typography } from '../theme/typography';

interface CustomButtonProps {
  title: string;
  onPress: () => void;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  icon?: LucideIcon;
  iconSize?: number;
  iconColor?: string;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'filled' | 'outline';
}

const CustomButton: React.FC<CustomButtonProps> = ({
  title,
  onPress,
  backgroundColor,
  borderColor,
  textColor,
  icon: Icon,
  iconSize = ms(20),
  iconColor,
  style,
  textStyle,
  loading = false,
  disabled = false,
  variant = 'filled',
}) => {
  const isOutline = variant === 'outline';

  const containerStyles: StyleProp<ViewStyle> = [
    styles.container,
    {
      backgroundColor: backgroundColor || (isOutline ? 'transparent' : Colors.primary),
      borderColor: borderColor || (isOutline ? Colors.primary : 'transparent'),
      borderWidth: isOutline || borderColor ? 1 : 0,
    },
    style,
  ];

  const contentTextColor = textColor || (isOutline ? Colors.primary : Colors.white);

  if (disabled || loading) {
    containerStyles.push(styles.disabled);
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={containerStyles}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={contentTextColor} size="small" />
      ) : (
        <>
          {Icon && (
            <Icon
              size={iconSize}
              color={iconColor || contentTextColor}
              style={styles.icon}
            />
          )}
          <Text style={[styles.text, { color: contentTextColor }, textStyle]}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: s(16),
    borderRadius: ms(25),
    minHeight: vs(38),
  },
  text: {
    ...Typography.button,
    fontSize: ms(14),
    fontWeight: '600',
  },
  icon: {
    marginRight: s(8),
  },
  disabled: {
    opacity: 0.6,
  },
});

export default CustomButton;
