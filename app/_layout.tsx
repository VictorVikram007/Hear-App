// app/_layout.tsx
import { useEffect } from 'react';
import { Stack, SplashScreen as ExpoSplashScreen } from 'expo-router';
import { useFonts } from 'expo-font';

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    PacificaCondensed: require('@/assets/fonts/PacificaCondensed-Regular.ttf'),
  });

  useEffect(() => {
    if (!fontsLoaded) {
      ExpoSplashScreen.preventAutoHideAsync();
    } else {
      ExpoSplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <Stack initialRouteName="splash">
      {/* Splash screen route */}
      <Stack.Screen name="splash" options={{ headerShown: false }} />

      {/* Onboarding and Login screens */}
      <Stack.Screen name="onboarding" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="report-upload" options={{ headerShown: false }} />
      <Stack.Screen name="profile" options={{ headerShown: false }} />

      {/* Your tab-based app */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}
