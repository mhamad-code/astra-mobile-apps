import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight } from 'lucide-react-native';
import { Path, Svg } from 'react-native-svg';
import { c, dim, glyph, radius, space, textLeading, textSize, tracking } from '@/components/theme';
import { T, Tap, ui, useSize } from '@/components/ui';
import { useShop } from '@/lib/shop';
import type { DemoSession } from '@/lib/purchase';

// Apple silhouette from Simple Icons. Google supplies the full-color G in assets.
const appleMark =
  'M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701';
function AppleMark() {
  return (
    <Svg width={glyph.base} height={glyph.base} viewBox="0 0 24 24">
      <Path fill={c.white} d={appleMark} />
    </Svg>
  );
}

const photo = require('../../assets/living.jpg');
export default function SignIn() {
  const { update } = useShop();
  const { top, bottom } = useSafeAreaInsets();
  const { width, height, compact } = useSize();
  const inset = compact ? space.gutter : space.section;
  const opening = Math.max(width * 0.72, Math.min(width * 1.09, height - bottom - dim.bar * 6));
  function enter(session: DemoSession) {
    update({ session });
  }
  return (
    <ScrollView
      style={ui.page}
      contentContainerStyle={{ flexGrow: 1 }}
      contentInsetAdjustmentBehavior="never"
      showsVerticalScrollIndicator={false}
      bounces={false}
    >
      <View style={{ height: opening, overflow: 'hidden', backgroundColor: c.green }}>
        <Image
          source={photo}
          accessible={false}
          style={{ position: 'absolute', height: opening, width: opening * (916 / 566), right: 0 }}
        />
        <LinearGradient colors={c.photoShade} style={[StyleSheet.absoluteFill, { height: '49%' }]} />
        <View style={[ui.row, { paddingHorizontal: inset, paddingTop: top + space.sm, gap: space.xs }]}>
          <Svg width={dim.mini} height={dim.mini} viewBox="0 0 48 48" accessible={false}>
            <Path
              fill={c.paper}
              d="M5 13V11Q5 3 12 3H28Q36 3 36 11V20H21Q18 20 16 22Q14 12 5 13ZM5 19q0-3.5 3-3 6 1 6 10v9Q5 35 5 30ZM16 28q0-5.5 6-5.5h10q5 0 5 6.5H16zm17-5.5Q43 22 43 31v6h-4v-7q0-5-6-7.5M16 31H37V37H16ZM9 37h5l-2 7H9zm26 0h4l1 7h-2z"
            />
          </Svg>
          <T
            weight="extra"
            color={c.white}
            size={textSize.display}
            style={{ letterSpacing: tracking.wordmark }}
          >
            Oakory
          </T>
        </View>
      </View>
      <View style={[s.panel, { paddingHorizontal: inset, paddingBottom: Math.max(bottom, space.lg) }]}>
        <View style={s.intro}>
          <T accessibilityRole="header" weight="bold" size={textSize.display} style={s.centerText}>
            Welcome to Oakory
          </T>
          <T size={textSize.action} color={c.muted} style={s.description}>
            Sign in to see your favorites and order history.
          </T>
        </View>
        <View style={{ gap: space.md }}>
          <Tap
            label="Continue with Google"
            onPress={() => enter('Google')}
            style={[s.provider, s.google]}
          >
            <Image
              accessible={false}
              resizeMode="contain"
              style={s.googleMark}
              source={require('../../assets/google.png')}
            />
            <T weight="semi" size={textSize.action}>
              Continue with Google
            </T>
          </Tap>
          <Tap label="Continue with Apple" onPress={() => enter('Apple')} style={[s.provider, s.apple]}>
            <AppleMark />
            <T weight="semi" size={textSize.action} color={c.white}>
              Continue with Apple
            </T>
          </Tap>
          <Tap
            label="Continue as guest"
            onPress={() => enter('guest')}
            style={[ui.row, ui.center, s.guest]}
          >
            <T weight="bold" size={textSize.action} color={c.green}>
              Continue as guest
            </T>
            <ArrowRight size={glyph.small} color={c.green} />
          </Tap>
        </View>
        <T color={c.muted} size={textSize.small} style={s.centerText}>
          Demo only. No personal accounts are connected.
        </T>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  panel: {
    flexGrow: 1,
    marginTop: -radius.sheet,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: c.bg,
    paddingTop: space.group,
    gap: space.section,
    justifyContent: 'space-between',
  },
  intro: { alignItems: 'center', gap: space.sm },
  centerText: { textAlign: 'center' },
  description: {
    textAlign: 'center',
    lineHeight: textLeading.large,
    maxWidth: dim.copyWidth - space.section,
  },
  provider: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.md,
    borderRadius: radius.control,
    minHeight: dim.button,
    paddingVertical: space.md,
    paddingHorizontal: space.sm,
  },
  google: { backgroundColor: c.white, borderColor: c.handle, borderWidth: 1 },
  googleMark: { width: glyph.base, height: glyph.base },
  apple: { backgroundColor: c.providerBlack },
  guest: { minHeight: dim.mark, gap: space.sm },
});
