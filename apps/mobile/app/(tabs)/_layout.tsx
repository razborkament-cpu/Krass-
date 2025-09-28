import { Tabs } from 'expo-router';
import React from 'react';
import { View, Text } from 'react-native';

import { colors } from '@/theme/tokens';

function TabIcon({ label }: { label: string }) {
  return (
    <View style={{ alignItems: 'center' }}>
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          borderWidth: 2,
          borderColor: colors.white,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 6,
        }}
      >
        <Text style={{ color: colors.white }}>▦</Text>
      </View>
      <Text style={{ color: colors.white }}>{label}</Text>
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.black, borderTopColor: colors.white },
      }}
    >
      <Tabs.Screen
        name="orders"
        options={{ title: 'Заказы', tabBarIcon: () => <TabIcon label="Заказы" /> }}
      />
      <Tabs.Screen
        name="print"
        options={{ title: 'Печать', tabBarIcon: () => <TabIcon label="Печать" /> }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: 'Настройки', tabBarIcon: () => <TabIcon label="Настройки" /> }}
      />
    </Tabs>
  );
}
