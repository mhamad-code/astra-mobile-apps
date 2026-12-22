import { type ReactNode, useEffect, useState } from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import { createCSSAnimatedComponent, useReducedMotion } from 'react-native-reanimated'
import { SymbolView, type SFSymbol, type AndroidSymbol } from 'expo-symbols'
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect'
import { Image } from 'expo-image'
import { useRouter } from 'expo-router'
import { coverOf } from './catalog'
import { readArt } from '../modules/device-music'
import { type Track } from './model'
import { layout, motion, size, space, type, useTheme, water, white } from './theme'

const PressSurface = createCSSAnimatedComponent(View)

const icons = {
  library: ['music.note.list', 'library_music'],
  moon: ['moon.stars', 'bedtime'],
  clock: ['timer', 'timer'],
  play: ['play.fill', 'play_arrow'],
  pause: ['pause.fill', 'pause'],
  heart: ['heart', 'favorite_border'],
  loved: ['heart.fill', 'favorite'],
  back: ['backward.fill', 'skip_previous'],
  forward: ['forward.fill', 'skip_next'],
  shuffle: ['shuffle', 'shuffle'],
  repeat: ['repeat', 'repeat'],
  once: ['repeat.1', 'repeat_one'],
  queue: ['list.bullet', 'queue_music'],
  plus: ['plus', 'add'],
  close: ['xmark', 'close'],
  more: ['ellipsis', 'more_horiz'],
  remove: ['minus.circle', 'do_not_disturb_on'],
  search: ['magnifyingglass', 'search'],
  check: ['checkmark', 'check'],
  speaker: ['speaker.wave.2.fill', 'volume_up'],
  clear: ['xmark.circle.fill', 'cancel'],
} satisfies Record<string, [SFSymbol, AndroidSymbol]>
export type IconName = keyof typeof icons

export function Icon({
  name,
  color = white,
  side = size.icon,
}: {
  name: IconName
  color?: string
  side?: number
}) {
  const [ios, android] = icons[name]
  if (Platform.OS === 'android') {
    const symbol = android.replaceAll('_', '-') as keyof typeof MaterialIcons.glyphMap
    return (
      <MaterialIcons
        name={symbol}
        size={side}
        color={color}
        allowFontScaling={false}
        accessible={false}
      />
    )
  }
  return (
    <SymbolView
      name={{ ios, android }}
      weight="medium"
      size={side}
      tintColor={color}
      style={{ width: side, height: side }}
      accessible={false}
    />
  )
}

type TouchProps = {
  label: string
  onPress: () => void
  children: ReactNode
  disabled?: boolean
  selected?: boolean
  style?: StyleProp<ViewStyle>
  inner?: StyleProp<ViewStyle>
}
export function Touch({ label, onPress, children, disabled, selected, style, inner }: TouchProps) {
  const [down, setDown] = useState(false)
  const reduced = useReducedMotion()
  return (
    <Pressable
      style={style}
      disabled={disabled}
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ disabled, selected }}
      pressRetentionOffset={16}
      onPress={onPress}
      onPressIn={() => setDown(true)}
      onPressOut={() => setDown(false)}
    >
      <PressSurface
        style={[
          inner,
          {
            transitionDuration: motion.press,
            transitionTimingFunction: motion.css,
            transitionProperty: ['transform', 'opacity'],
            opacity: disabled ? 0.46 : down ? 0.75 : 1,
            transform: [{ scale: down && !reduced ? 0.97 : 1 }],
          },
        ]}
      >
        {children}
      </PressSurface>
    </Pressable>
  )
}

const glass = isLiquidGlassAvailable()
export function Surface({
  children,
  light,
  style,
}: {
  children: ReactNode
  light?: boolean
  style?: StyleProp<ViewStyle>
}) {
  const decoration = light ? styles.bright : styles.frost
  if (glass)
    return (
      <GlassView
        glassEffectStyle="clear"
        colorScheme={light ? 'light' : 'dark'}
        tintColor={light ? water.glass : water.darkGlass}
        style={style}
      >
        {children}
      </GlassView>
    )
  return <View style={[decoration, style]}>{children}</View>
}

export function Cover({ track, side = size.thumb }: { track: Track; side?: number }) {
  const [found, setFound] = useState<{ uri: string; art: string }>()
  useEffect(() => {
    const uri = track.uri
    if (uri && !track.art) void readArt(uri).then((a) => a && setFound({ uri, art: a.art }))
  }, [track.uri, track.art])
  const art = found && found.uri === track.uri ? { uri: found.art } : coverOf(track)
  return (
    <Image
      source={art}
      style={{ width: side, height: side, borderRadius: size.radius }}
      contentFit="cover"
      contentPosition={{ top: '13%' }}
      accessible={false}
    />
  )
}

export function SheetHeading({ title, action }: { title: string; action?: ReactNode }) {
  const theme = useTheme()
  const router = useRouter()
  return (
    <View style={[layout.apart, styles.heading]}>
      <Text
        accessibilityRole="header"
        adjustsFontSizeToFit
        numberOfLines={1}
        style={[type.headline, layout.fill, { color: theme.text }]}
      >
        {title}
      </Text>
      {action}
      <Touch
        label="Close"
        onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        inner={[layout.circle, { backgroundColor: theme.field }]}
      >
        <Icon name="close" side={size.small} color={theme.text} />
      </Touch>
    </View>
  )
}

export function Empty({ title, message }: { title: string; message: string }) {
  const theme = useTheme()
  return (
    <View style={styles.empty}>
      <Text style={[type.title, styles.align, { color: theme.text }]}>{title}</Text>
      <Text style={[type.body, styles.align, { color: theme.muted }]}>{message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  bright: { backgroundColor: water.glass, borderWidth: 1, borderColor: water.edge },
  frost: { backgroundColor: water.darkGlass, borderWidth: 1, borderColor: water.edgeDark },
  heading: {
    gap: space.s,
    paddingHorizontal: space.page,
    paddingTop: space.roomy,
    paddingBottom: space.l,
  },
  empty: {
    alignItems: 'center',
    gap: space.xs,
    padding: space.large,
    paddingVertical: space.section,
  },
  align: { textAlign: 'center' },
})
