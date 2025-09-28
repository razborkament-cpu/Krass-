import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

import { colors, spacing } from '@/theme/tokens';

type Props = { onPress?: () => void };

export function FAB({ onPress }: Props) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={{
        position: 'absolute',
        right: spacing.xl,
        bottom: spacing.xl * 3,
        backgroundColor: '#D9D9D9',
        width: 56,
        height: 56,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontSize: 32, color: colors.black }}>+</Text>
    </TouchableOpacity>
  );
}
