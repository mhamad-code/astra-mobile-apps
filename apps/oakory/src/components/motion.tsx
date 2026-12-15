import { space, dim, radius, c, maxWidth } from '@/components/theme';
import { useEffect, type ReactNode } from 'react';
import { Platform, View, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  cancelAnimation,
  interpolate,
  Extrapolation,
  Easing,
  cubicBezier,
  useReducedMotion,
  FadeInDown,
  FadeOutDown,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import * as Haptics from 'expo-haptics';

const easeOut = Easing.bezier(0.23, 1, 0.32, 1);
const enter = FadeInDown.duration(300).easing(easeOut);
const exit = FadeOutDown.duration(250).easing(easeOut);
const appear = FadeIn.duration(150).easing(easeOut);
const fade = FadeOut.duration(120).easing(easeOut);
export function Toast({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <Animated.View
      entering={reduced ? appear : enter}
      exiting={reduced ? fade : exit}
      style={{
        position: 'absolute',
        zIndex: 5,
        bottom: dim.toastBottom,
        left: space.gutter,
        right: space.gutter,
      }}
    >
      {children}
    </Animated.View>
  );
}
export const AnimatedTap = Animated.createAnimatedComponent(Pressable);
export const feedback = {
  transitionProperty: ['transform', 'opacity'],
  transitionDuration: 120,
  transitionTimingFunction: cubicBezier(0.23, 1, 0.32, 1),
} as const;
function snap() {
  if (Platform.OS !== 'web') void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
}
// These panels are local controls. The header owns the drag and the body keeps its native scroll.
export function Panel({
  heading,
  children,
  bottom,
  close,
}: {
  heading: ReactNode;
  children: ReactNode;
  bottom: number;
  close: () => void;
}) {
  const reduced = useReducedMotion();
  const offset = useSharedValue(0),
    start = useSharedValue(0),
    height = useSharedValue(1),
    progress = useSharedValue(0);
  useEffect(() => {
    progress.set(
      withTiming(1, { duration: reduced ? 150 : 300, easing: Easing.bezier(0.32, 0.72, 0, 1) }),
    );
  }, [progress, reduced]);
  const drag = usePanGesture({
    activeOffsetY: [-10, 10],
    onActivate: () => {
      cancelAnimation(offset);
      start.set(offset.get());
    },
    onUpdate: (e) => {
      const y = start.get() + e.translationY,
        h = height.get();
      offset.set(y >= 0 ? y : (y * h * 0.55) / (h + 0.55 * Math.abs(y)));
    },
    onDeactivate: (e) => {
      const velocity = e.velocityY,
        h = height.get();
      if (!e.canceled && offset.get() + velocity * 0.499 > h * 0.4) {
        offset.set(
          withSpring(
            h,
            { duration: 300, dampingRatio: 1, overshootClamping: true, velocity },
            (finished) => {
              if (finished) scheduleOnRN(close);
            },
          ),
        );
      } else {
        offset.set(withSpring(0, { duration: 300, dampingRatio: 0.8, velocity }));
        if (!e.canceled) scheduleOnRN(snap);
      }
    },
  });
  const shade = useAnimatedStyle(() => ({
    opacity: progress.get() * interpolate(offset.get(), [0, height.get()], [1, 0], Extrapolation.CLAMP),
  }));
  const panel = useAnimatedStyle(() => ({
    opacity: reduced ? progress.get() : 1,
    transform: [{ translateY: offset.get() + (reduced ? 0 : height.get() * (1 - progress.get())) }],
  }));
  return (
    <>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: c.scrim }, shade]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss"
          style={StyleSheet.absoluteFill}
          onPress={close}
        />
      </Animated.View>
      <Animated.View
        accessibilityViewIsModal
        onAccessibilityEscape={close}
        onLayout={(e) => height.set(e.nativeEvent.layout.height)}
        style={[
          {
            width: '100%',
            maxWidth,
            backgroundColor: c.bg,
            borderTopLeftRadius: radius.sheet,
            borderTopRightRadius: radius.sheet,
            paddingBottom: Math.max(space.xl, bottom),
            maxHeight: '95%',
          },
          panel,
        ]}
      >
        <GestureDetector gesture={drag}>
          <View collapsable={false}>
            <View
              style={{
                alignSelf: 'center',
                width: dim.mini,
                height: space.xs,
                borderRadius: radius.small,
                backgroundColor: c.handle,
                marginTop: space.sm,
              }}
            />
            {heading}
          </View>
        </GestureDetector>
        {children}
      </Animated.View>
    </>
  );
}
