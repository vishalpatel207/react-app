import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { AuthProvider } from '@/contexts';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <AuthProvider>
      <ThemeProvider value={DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="login" options={{ title: 'Login' }} />
          <Stack.Screen name="profile" options={{ title: 'Profile' }} />
          <Stack.Screen name="services" options={{ title: 'Our Services' }} />
          <Stack.Screen name="unified-dashboard" options={{ title: 'Dashboard' }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
          <Stack.Screen name="idea-owner/signup" options={{ title: 'Idea Owner Signup' }} />
          <Stack.Screen name="idea-owner/login" options={{ title: 'Idea Owner Login' }} />
          <Stack.Screen name="idea-owner/dashboard" options={{ title: 'Idea Owner Dashboard' }} />
          <Stack.Screen name="investor/signup" options={{ title: 'Investor Signup' }} />
          <Stack.Screen name="investor/login" options={{ title: 'Investor Login' }} />
          <Stack.Screen name="investor/dashboard" options={{ title: 'Investor Dashboard' }} />
          <Stack.Screen name="how-it-works" options={{ title: 'How It Works' }} />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </AuthProvider>
  );
}