import React from 'react';
import { View, Text } from 'react-native';

import { Header } from '@/components/Header';
import { colors, spacing, typography } from '@/theme/tokens';

export default function OrdersScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <Header />
      <View style={{ padding: spacing.xl }}>
        <Text style={{ ...typography.h1, color: 'white' }}>История заказов</Text>
        <Text style={{ color: 'white', marginTop: 8 }}>Пока пусто.</Text>
      </View>
    </View>
  );
}
