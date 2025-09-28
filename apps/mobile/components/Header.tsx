import React from 'react';
import { View, Text } from 'react-native';

import { colors, spacing, typography } from '@/theme/tokens';

export function Header() {
  return (
    <View
      style={{
        paddingTop: spacing.xl,
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing.lg,
        backgroundColor: colors.black,
      }}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing.md }}>
        <View
          style={{
            backgroundColor: colors.accentRed,
            borderRadius: 12,
            paddingHorizontal: spacing.md,
            paddingVertical: 6,
          }}
        >
          <Text style={{ color: colors.white, fontWeight: '800', letterSpacing: 1 }}>KRAS</Text>
        </View>
        <Text style={{ ...typography.title, color: colors.white }}>KRAS ПЕЧАТЬ</Text>
      </View>
    </View>
  );
}
