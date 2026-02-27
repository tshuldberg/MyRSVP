import React from 'react';
import { Stack } from 'expo-router';
import { colors } from '../../../../../packages/ui/src';

export default function RsvpLayout() {
  return (
    <Stack
      screenOptions={{
        contentStyle: { backgroundColor: colors.background },
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerTitleStyle: { fontFamily: 'Inter', fontWeight: '600' },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'MyRSVP',
        }}
      />
    </Stack>
  );
}
