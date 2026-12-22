import { StyleSheet, View, useWindowDimensions } from 'react-native'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler'
import Animated, {
  cancelAnimation,
  createCSSAnimatedComponent,
  cubicBezier,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { scheduleOnRN } from 'react-native-worklets'
import { commit, usePlayer } from './player'
import { coverOf } from './catalog'
import { motion, size, water } from './theme'

const MovingArt = createCSSAnimatedComponent(View)
const drift = {
  from: { transform: [{ scale: 1 }] },
  to: { transform: [{ scale: 1.045 }] },
}
const ease = cubicBezier(0.77, 0, 0.175, 1)

const tinted = (c: string) =>
  [0.55, 0, 0.72, 0.95, 1].map((a) => `rgba(${c},${a})`) as [string, string, ...string[]]

export function Scene() {
  const { current, playing, move } = usePlayer()
  const { height, width, fontScale } = useWindowDimensions()
  const reduced = useReducedMotion()
  const short = height < size.short || fontScale > 1.25
  const x = useSharedValue(0)
  const start = useSharedValue(0)
  const swipe = (step: number) => {
    commit()
    move(step)
  }
  const gesture = usePanGesture({
    activeOffsetX: [-12, 12],
    failOffsetY: [-16, 16],
    onActivate: () => {
      cancelAnimation(x)
      start.set(x.get())
    },
    onUpdate: (e) => {
      const drag = start.get() + e.translationX
      x.set((drag * 0.16) / (1 + Math.abs(drag) / width))
    },
    onDeactivate: (e) => {
      const projected = e.translationX + e.velocityX * 0.19
      if (!e.canceled && Math.abs(projected) > width * 0.24)
        scheduleOnRN(swipe, projected < 0 ? 1 : -1)
      x.set(withSpring(0, { duration: 400, dampingRatio: 0.8, velocity: e.velocityX * 0.07 }))
    },
  })
  const shift = useAnimatedStyle(() => {
    const offset = reduced ? 0 : x.get()
    return { transform: [{ translateX: offset }, { scale: 1 + (2 * Math.abs(offset)) / width }] }
  })
  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={styles.frame} accessible={false}>
        <Animated.View style={[styles.frame, shift]} pointerEvents="none">
          <MovingArt
            style={[
              styles.frame,
              !reduced && {
                animationName: drift,
                animationDuration: motion.drift,
                animationDirection: 'alternate',
                animationIterationCount: 'infinite',
                animationTimingFunction: ease,
                animationPlayState: playing ? 'running' : 'paused',
              },
            ]}
          >
            <Image
              source={coverOf(current)}
              style={styles.frame}
              contentFit="cover"
              contentPosition={{ top: '30%' }}
              transition={reduced ? 0 : motion.change}
              accessible={false}
            />
          </MovingArt>
        </Animated.View>
        <LinearGradient
          pointerEvents="none"
          style={styles.frame}
          colors={current.color ? tinted(current.color) : [
            water.clear,
            water.clear,
            short ? water.night : water.shade,
            water.deep,
            water.deep,
          ]}
          locations={short ? [0, 0.24, 0.44, 0.82, 1] : [0, 0.39, 0.515, 0.86, 1]}
        />
      </Animated.View>
    </GestureDetector>
  )
}

const styles = StyleSheet.create({ frame: { ...StyleSheet.absoluteFill, overflow: 'hidden' } })
