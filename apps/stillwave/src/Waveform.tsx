import { memo, useEffect, useState } from 'react'
import { StyleSheet, TextInput, View } from 'react-native'
import {
  GestureDetector,
  usePanGesture,
  useCompetingGestures,
  useTapGesture,
} from 'react-native-gesture-handler'
import Animated, {
  clamp,
  Easing,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'
import { useAudioPlayerStatus } from 'expo-audio'
import { commit, usePlayer } from './player'
import { time } from './model'
import { layout, size, space, type, water, white } from './theme'

const Readout = Animated.createAnimatedComponent(TextInput)
const Bars = memo(function Bars({
  wave,
  color,
  width,
}: {
  wave?: number[]
  color: string
  width: number
}) {
  return wave ? (
    <View style={[layout.apart, styles.bars, { width }]}>
      {wave.map((amp, i) => (
        <View
          key={i}
          style={[
            styles.bar,
            { height: Math.max(size.bar, (size.signal * amp) / 100), backgroundColor: color },
          ]}
        />
      ))}
    </View>
  ) : (
    <View style={[styles.line, { width, backgroundColor: color }]} />
  )
})

export default function Waveform() {
  const { current, player } = usePlayer()
  const status = useAudioPlayerStatus(player)
  const duration = status.duration || current.duration
  const [width, setWidth] = useState(1)
  const position = useSharedValue(0)
  const dragging = useSharedValue(false)
  const elapsed = Math.max(0, status.currentTime || 0)

  useEffect(() => {
    if (!dragging.get()) {
      const target = Math.min(1, elapsed / duration)
      position.set(
        status.playing && Math.abs(position.get() - target) < 0.025
          ? withTiming(target, { duration: 200, easing: Easing.linear })
          : target,
      )
    }
  }, [elapsed, duration, status.playing, position, dragging])

  function seek(fraction: number) {
    commit()
    const target = Math.max(0, Math.min(duration - 0.1, duration * fraction))
    void player
      .seekTo(target, 0, 0)
      .catch(() => position.set(elapsed / duration))
      .finally(() => dragging.set(false))
  }
  const pan = usePanGesture({
    enabled: status.isLoaded,
    minDistance: 4,
    onActivate: (e) => {
      dragging.set(true)
      position.set(clamp(e.x / width, 0, 1))
    },
    onUpdate: (e) => {
      position.set(clamp(e.x / width, 0, 1))
    },
    onDeactivate: (e) => {
      if (e.canceled) {
        dragging.set(false)
        position.set(elapsed / duration)
      } else scheduleOnRN(seek, position.get())
    },
  })
  const tap = useTapGesture({
    enabled: status.isLoaded,
    onActivate: (e) => {
      const fraction = clamp(e.x / width, 0, 1)
      dragging.set(true)
      position.set(fraction)
      scheduleOnRN(seek, fraction)
    },
  })
  const gesture = useCompetingGestures(pan, tap)
  const mask = useAnimatedStyle(() => ({
    transform: [{ translateX: (position.get() - 1) * width }],
  }))
  const aligned = useAnimatedStyle(() => ({
    transform: [{ translateX: (1 - position.get()) * width }],
  }))
  const marker = useAnimatedStyle(() => ({
    transform: [{ translateX: position.get() * (width - size.mark) }],
  }))
  const readout = useAnimatedProps(() => {
    const value = time(Math.round(position.get() * duration))
    return { text: value, defaultValue: value }
  })
  return (
    <View>
      <GestureDetector gesture={gesture}>
        <Animated.View
          style={styles.scrub}
          onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
          accessible
          accessibilityRole="adjustable"
          accessibilityLabel="Playback position"
          accessibilityValue={{
            min: 0,
            max: Math.round(duration),
            now: Math.round(elapsed),
            text: time(elapsed) + ' of ' + time(duration),
          }}
          accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
          onAccessibilityAction={(e) =>
            seek((elapsed + (e.nativeEvent.actionName === 'increment' ? 10 : -10)) / duration)
          }
        >
          <View style={styles.window} pointerEvents="none">
            <Bars wave={current.waveform} color={water.signal} width={width} />
            <Animated.View style={[styles.clip, mask]}>
              <Animated.View style={[styles.scrub, aligned]}>
                <Bars wave={current.waveform} color={white} width={width} />
              </Animated.View>
            </Animated.View>
          </View>
          <Animated.View
            pointerEvents="none"
            style={[styles.marker, marker, !current.waveform && styles.dot]}
          />
        </Animated.View>
      </GestureDetector>
      <View
        style={[layout.apart, styles.timestamps]}
        pointerEvents="none"
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Readout
          maxFontSizeMultiplier={size.titleScale}
          editable={false}
          underlineColorAndroid={water.transparent}
          defaultValue={time(elapsed)}
          style={[type.time, styles.elapsed]}
          animatedProps={readout}
        />
        <TextInput
          maxFontSizeMultiplier={size.titleScale}
          editable={false}
          underlineColorAndroid={water.transparent}
          value={time(Math.round(duration))}
          style={[type.time, styles.elapsed, styles.duration]}
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  scrub: { height: size.tap, justifyContent: 'center' },
  window: { height: size.tap, justifyContent: 'center', overflow: 'hidden' },
  bars: { height: size.signal },
  bar: { width: size.bar, borderRadius: size.bar },
  line: { height: size.mark, borderRadius: size.mark },
  clip: { ...StyleSheet.absoluteFill, overflow: 'hidden' },
  marker: {
    position: 'absolute',
    height: size.tap,
    width: size.mark,
    borderRadius: size.mark,
    backgroundColor: white,
  },
  dot: { height: space.m, width: space.m, marginLeft: -space.xs, borderRadius: space.m },
  timestamps: { marginTop: space.s },
  elapsed: { color: white, padding: 0, minWidth: size.artwork, textAlign: 'left' },
  duration: { color: water.soft, textAlign: 'right' },
})
