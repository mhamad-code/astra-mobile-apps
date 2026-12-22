import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { Platform } from 'react-native'
import { useEffect } from 'react'
import { Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import * as SplashScreen from 'expo-splash-screen'
import { useFonts } from 'expo-font'
import { PlusJakartaSans_600SemiBold } from '@expo-google-fonts/plus-jakarta-sans/600SemiBold'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { useReducedMotion } from 'react-native-reanimated'
import { PlayerProvider } from '../src/player'
import { layout, size, useTheme } from '../src/theme'

void SplashScreen.preventAutoHideAsync()

export default function Layout() {
  const [loaded, error] = useFonts({
    Jakarta: PlusJakartaSans_600SemiBold,
    ...(Platform.OS === 'android' ? MaterialIcons.font : {}),
  })
  const theme = useTheme()
  const reduced = useReducedMotion()
  useEffect(() => {
    if (loaded || error) void SplashScreen.hideAsync()
  }, [loaded, error])
  if (!loaded && !error) return null
  const sheet = {
    presentation: 'formSheet' as const,
    sheetAllowedDetents: [0.82, 1],
    sheetCornerRadius: size.sheet,
    sheetGrabberVisible: true,
    contentStyle: { backgroundColor: theme.bg },
  }
  return (
    <GestureHandlerRootView style={layout.fill}>
      <PlayerProvider>
        <StatusBar style="dark" />
        <Stack screenOptions={{ headerShown: false, animation: reduced ? 'fade' : 'default' }}>
          <Stack.Screen
            name="player"
            options={Platform.OS === 'ios' ? { statusBarStyle: 'dark' } : undefined}
          />
          <Stack.Screen name="library" options={sheet} />
          <Stack.Screen name="queue" options={{ ...sheet, sheetAllowedDetents: [0.62, 1] }} />
          <Stack.Screen name="timer" options={{ ...sheet, sheetAllowedDetents: [0.58, 1] }} />
        </Stack>
      </PlayerProvider>
    </GestureHandlerRootView>
  )
}
