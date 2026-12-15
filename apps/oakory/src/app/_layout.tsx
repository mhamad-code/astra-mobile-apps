import { textSize, space, radius, glyph } from '@/components/theme';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useReducedMotion } from 'react-native-reanimated';
import { Toast } from '@/components/motion';
import { useEffect } from 'react';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { DMSans_400Regular } from '@expo-google-fonts/dm-sans/400Regular';
import { DMSans_500Medium } from '@expo-google-fonts/dm-sans/500Medium';
import { DMSans_600SemiBold } from '@expo-google-fonts/dm-sans/600SemiBold';
import { DMSans_700Bold } from '@expo-google-fonts/dm-sans/700Bold';
import { DMSans_800ExtraBold } from '@expo-google-fonts/dm-sans/800ExtraBold';
import { CheckCircle2, ArrowRight } from 'lucide-react-native';
import { View } from 'react-native';
import { ShopProvider, useShop } from '@/lib/shop';
import { c, ui, T, Tap, maxWidth } from '@/components/ui';

void SplashScreen.preventAutoHideAsync().catch(() => {});
function AppContent() {
  const reduced = useReducedMotion();
  const { ready, notice, clear, session } = useShop();
  const [loaded, err] = useFonts({
    DMRegular: DMSans_400Regular,
    DMMedium: DMSans_500Medium,
    DMSemi: DMSans_600SemiBold,
    DMBold: DMSans_700Bold,
    DMExtra: DMSans_800ExtraBold,
  });
  useEffect(() => {
    if (ready && (loaded || err)) void SplashScreen.hideAsync();
  }, [ready, loaded, err]);
  if (!ready || (!loaded && !err)) return null;
  return (
    <View style={[ui.page, { backgroundColor: c.desktop, alignItems: 'center' }]}>
      <View style={[ui.page, { width: '100%', maxWidth }]}>
        <StatusBar style={session ? 'dark' : 'light'} />
        <Stack
          screenOptions={{
            animation: reduced ? 'fade' : 'default',
            headerShown: false,
            statusBarStyle: 'dark',
            contentStyle: { backgroundColor: c.bg },
          }}
        >
          <Stack.Protected guard={!!session}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="browse" />
            <Stack.Screen name="search" />
            <Stack.Screen name="product" />
            <Stack.Screen name="cart" />
            <Stack.Screen name="checkout" />
            <Stack.Screen name="order" />
            <Stack.Screen name="help" />
            <Stack.Screen name="confirmation" options={{ gestureEnabled: false, animation: 'fade' }} />
          </Stack.Protected>
          <Stack.Protected guard={!session}>
            <Stack.Screen name="sign-in" options={{ animation: 'fade', statusBarStyle: 'light' }} />
          </Stack.Protected>
        </Stack>
        {notice && (
          <Toast>
            <Tap
              accessibilityLiveRegion="polite"
              style={[
                ui.row,
                {
                  gap: space.sm,
                  borderRadius: radius.photo,
                  paddingVertical: space.lg,
                  paddingHorizontal: space.md,
                  backgroundColor: c.shade,
                },
              ]}
              onPress={() => {
                clear();
                if (notice.cart) router.navigate('/cart');
              }}
            >
              <CheckCircle2 size={glyph.base} color={c.white} />
              <T size={textSize.meta} weight="semi" color={c.white} style={ui.grow}>
                {notice.message}
              </T>
              {notice.cart && (
                <>
                  <T color={c.white} size={textSize.meta} weight="bold">
                    View Cart
                  </T>
                  <ArrowRight size={glyph.tiny} color={c.white} />
                </>
              )}
            </Tap>
          </Toast>
        )}
      </View>
    </View>
  );
}
export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ShopProvider>
        <AppContent />
      </ShopProvider>
    </GestureHandlerRootView>
  );
}
