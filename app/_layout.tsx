import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';


export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <Stack>
        <Stack.Screen
          name='auth/welcome'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/login'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/signup'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='auth/profile-setup'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name='profile-edit'
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
