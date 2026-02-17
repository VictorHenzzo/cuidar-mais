import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { ScreenNames } from '@/constants/routes';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  initialRouteName: ScreenNames.AUTH_WELCOME,
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen
          name={ScreenNames.AUTH_WELCOME}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={ScreenNames.AUTH_LOGIN}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={ScreenNames.AUTH_SIGNUP}
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name={ScreenNames.AUTH_PROFILE_SETUP}
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
