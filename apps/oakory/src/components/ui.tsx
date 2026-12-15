import {
  tracking,
  textSize,
  space,
  dim,
  radius,
  glyph,
  textLeading,
  c,
  f,
  maxWidth,
} from '@/components/theme';
import { type PropsWithChildren, type ReactNode } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
  type PressableProps,
  type TextProps,
  type ViewStyle,
  type StyleProp,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingCart,
  X,
  type LucideIcon,
} from 'lucide-react-native';
import { useShop } from '@/lib/shop';
import { itemCount } from '@/lib/purchase';

import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useReducedMotion } from 'react-native-reanimated';
import { Panel, AnimatedTap, feedback } from './motion';
export { c, f, maxWidth } from './theme';
export const ui = StyleSheet.create({
  page: { flex: 1, backgroundColor: c.bg },
  row: { flexDirection: 'row', alignItems: 'center' },
  spread: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  center: { justifyContent: 'center', alignItems: 'center' },
  grow: { flex: 1 },
  section: {
    paddingHorizontal: space.gutter,
    paddingTop: space.md,
    paddingBottom: space.section,
    gap: space.xl,
  },
  box: {
    backgroundColor: c.paper,
    borderRadius: radius.photo,
    padding: space.lg,
    gap: space.md,
  },
  line: { backgroundColor: c.line, height: 1 },
  separated: {
    borderBottomWidth: 1,
    borderBottomColor: c.line,
    paddingVertical: space.lg,
    gap: space.md,
  },
  field: {
    backgroundColor: c.paper,
    borderColor: c.line,
    borderWidth: 1,
    borderRadius: radius.control,
    height: dim.standard,
    paddingHorizontal: space.md,
    color: c.ink,
    fontFamily: f.medium,
    fontSize: textSize.body,
  },
});

export function useSize() {
  const { width, height } = useWindowDimensions();
  const w = Math.min(width, maxWidth);
  return {
    width: w,
    height,
    compact: w < dim.compactWidth,
    pad: w < dim.compactWidth ? space.lg : space.gutter,
  };
}
export function T({
  size = textSize.body,
  weight = 'regular',
  color = c.ink,
  style,
  ...rest
}: TextProps & { size?: number; weight?: keyof typeof f; color?: string }) {
  return (
    <Text
      maxFontSizeMultiplier={1.6}
      style={[
        {
          fontSize: size,
          fontFamily: f[weight],
          color,
          letterSpacing:
            size >= textSize.section ? tracking.title : size >= textSize.meta ? tracking.body : 0,
          includeFontPadding: false,
        },
        style,
      ]}
      {...rest}
    />
  );
}
type ActionProps = Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle>; label?: string };
export function Tap({ label, style, disabled, ...props }: ActionProps) {
  const reduced = useReducedMotion();
  const [pressed, setPressed] = useState(false);
  return (
    <AnimatedTap
      accessibilityRole="button"
      accessibilityLabel={label}
      disabled={disabled}
      pressRetentionOffset={space.lg}
      hitSlop={space.xs}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[
        style,
        feedback,
        {
          opacity: disabled ? 0.45 : pressed ? 0.78 : 1,
          transform: [{ scale: pressed && !reduced ? 0.97 : 1 }],
        },
      ]}
      {...props}
    />
  );
}
export function IconButton({
  icon: Icon,
  diameter = dim.mark,
  size = glyph.nav,
  color = c.ink,
  style,
  ...props
}: ActionProps & { icon: LucideIcon; diameter?: number; size?: number; color?: string }) {
  return (
    <Tap
      hitSlop={space.xs}
      style={[ui.center, { height: diameter, width: diameter, borderRadius: diameter / 2 }, style]}
      {...props}
    >
      <Icon size={size} strokeWidth={1.8} color={color} />
    </Tap>
  );
}
export function Button({
  title,
  icon: Icon,
  outline,
  danger,
  small,
  style,
  ...props
}: ActionProps & {
  title: string;
  icon?: LucideIcon;
  outline?: boolean;
  danger?: boolean;
  small?: boolean;
}) {
  const ink = danger ? c.red : outline ? c.green : c.white;
  return (
    <Tap
      label={title}
      style={[
        ui.row,
        ui.center,
        {
          gap: space.sm,
          minHeight: small ? dim.mark : dim.button,
          borderRadius: radius.control,
          paddingHorizontal: small ? space.lg : space.xl,
          backgroundColor: outline ? c.paper : c.green,
          borderWidth: outline ? 1 : 0,
          borderColor: danger ? c.red : c.green,
        },
        style,
      ]}
      {...props}
    >
      <T
        size={small ? textSize.body : textSize.action}
        weight="bold"
        color={ink}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {title}
      </T>
      {Icon && <Icon size={glyph.small} color={ink} />}
    </Tap>
  );
}
export function Chip({
  title,
  active,
  style,
  ...props
}: ActionProps & { title: string; active?: boolean }) {
  return (
    <Tap
      accessibilityState={{ selected: !!active }}
      style={[
        ui.center,
        {
          backgroundColor: active ? c.green : c.paper,
          paddingHorizontal: space.md,
          height: dim.chip,
          borderRadius: radius.photo,
          borderWidth: 1,
          borderColor: active ? c.green : c.line,
        },
        style,
      ]}
      {...props}
    >
      <T
        size={textSize.small}
        numberOfLines={1}
        adjustsFontSizeToFit
        weight="semi"
        color={active ? c.white : c.ink}
      >
        {title}
      </T>
    </Tap>
  );
}
export function Brand() {
  return (
    <View style={[ui.row, { gap: space.sm, minHeight: dim.status }]}>
      <Image style={{ width: dim.mark, height: dim.mark }} source={require('../../assets/chair.png')} />
      <View>
        <T
          weight="extra"
          size={textSize.display}
          style={{ lineHeight: textLeading.display, letterSpacing: tracking.wordmark }}
        >
          Oakory
        </T>
        <T
          weight="medium"
          size={textSize.small}
          color={c.muted}
          style={{ lineHeight: textLeading.caption, letterSpacing: tracking.tagline }}
        >
          Home &amp; Living
        </T>
      </View>
    </View>
  );
}
export function CartIcon() {
  const { cart, clear } = useShop(),
    count = itemCount(cart);
  return (
    <Tap
      label={'Cart, ' + count + ' items'}
      hitSlop={space.xs}
      onPress={() => {
        clear();
        router.push('/cart');
      }}
      style={[ui.center, { width: dim.mark, height: dim.mark }]}
    >
      <ShoppingCart color={c.ink} size={glyph.nav} strokeWidth={1.7} />
      {count > 0 && (
        <View
          style={[
            ui.center,
            {
              position: 'absolute',
              right: 0,
              top: 0,
              backgroundColor: c.green,
              borderRadius: radius.control,
              minWidth: dim.badge,
              height: dim.badge,
              paddingHorizontal: space.xs,
            },
          ]}
        >
          <T size={textSize.caption} color={c.white} weight="bold">
            {count}
          </T>
        </View>
      )}
    </Tap>
  );
}
export function goBack() {
  if (router.canGoBack()) router.back();
  else router.replace('/');
}
export function Page({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const { top } = useSafeAreaInsets();
  return <View style={[ui.page, { paddingTop: top }, style]}>{children}</View>;
}
export function Header({
  title,
  sub,
  root = false,
  cart = true,
  right,
}: {
  title: string;
  sub?: string;
  root?: boolean;
  cart?: boolean;
  right?: ReactNode;
}) {
  const { pad } = useSize();
  return (
    <View style={{ paddingHorizontal: pad, paddingTop: space.xs, paddingBottom: space.sm }}>
      <View style={[ui.row, { minHeight: dim.standard, gap: space.sm }]}>
        {!root && (
          <IconButton
            label="Go back"
            icon={ChevronLeft}
            style={{ marginLeft: -space.md }}
            onPress={goBack}
            size={glyph.nav}
          />
        )}
        <T
          weight="bold"
          size={root ? textSize.display : textSize.title}
          style={ui.grow}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {title}
        </T>
        {right}
        {cart && <CartIcon />}
      </View>
      {sub && (
        <T
          color={c.muted}
          size={textSize.small}
          style={{ marginLeft: root ? 0 : dim.mark + space.sm - space.md, marginBottom: space.xs }}
        >
          {sub}
        </T>
      )}
    </View>
  );
}
export function Heading({
  title,
  action,
  onPress,
}: {
  title: string;
  action?: string;
  onPress?: () => void;
}) {
  return (
    <View style={[ui.spread, { minHeight: dim.status }]}>
      <T weight="bold" size={textSize.section}>
        {title}
      </T>
      {onPress && (
        <Tap
          hitSlop={space.sm}
          style={[ui.row, { gap: space.sm, minHeight: dim.status }]}
          onPress={onPress}
        >
          <T size={textSize.meta} weight="semi">
            {action || 'View all'}
          </T>
          <ArrowRight size={glyph.tiny} color={c.ink} />
        </Tap>
      )}
    </View>
  );
}
export function Bottom({ children, style }: PropsWithChildren<{ style?: StyleProp<ViewStyle> }>) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View
      style={[
        {
          paddingBottom: Math.max(bottom, space.lg),
          paddingHorizontal: space.gutter,
          paddingTop: space.md,
          backgroundColor: c.paper,
          borderTopWidth: 1,
          borderColor: c.line,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}
export function Sheet({
  children,
  visible,
  title,
  close,
  footer,
}: PropsWithChildren<{ visible: boolean; title: string; close: () => void; footer?: ReactNode }>) {
  const { bottom, top } = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={close}
      statusBarTranslucent
    >
      <GestureHandlerRootView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{
            flex: 1,
            justifyContent: 'flex-end',
            alignItems: 'center',
            paddingTop: top + space.md,
          }}
        >
          <Panel
            bottom={bottom}
            close={close}
            heading={
              <View
                style={[
                  ui.spread,
                  { paddingLeft: space.xl, paddingRight: space.md, paddingVertical: space.sm },
                ]}
              >
                <T size={textSize.section} weight="bold">
                  {title}
                </T>
                <IconButton label="Close" icon={X} onPress={close} />
              </View>
            }
          >
            <ScrollView
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{
                paddingHorizontal: space.xl,
                paddingBottom: space.sm,
                gap: space.lg,
              }}
            >
              {children}
            </ScrollView>
            {footer && (
              <View style={{ marginTop: space.md, paddingHorizontal: space.xl }}>{footer}</View>
            )}
          </Panel>
        </KeyboardAvoidingView>
      </GestureHandlerRootView>
    </Modal>
  );
}
export function Row({
  icon: Icon,
  title,
  note,
  onPress,
  selected,
  style,
}: {
  icon?: LucideIcon;
  title: string;
  note?: string;
  onPress: () => void;
  selected?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Tap
      accessibilityState={{ selected }}
      style={[ui.row, { minHeight: dim.button, gap: space.md, paddingVertical: space.sm }, style]}
      onPress={onPress}
    >
      {Icon && <Icon size={glyph.base} strokeWidth={1.7} color={c.green} />}
      <View style={[ui.grow, { gap: space.tight }]}>
        <T weight="semi">{title}</T>
        {note && (
          <T size={textSize.small} color={c.muted} style={{ lineHeight: textLeading.meta }}>
            {note}
          </T>
        )}
      </View>
      {selected === undefined ? (
        <ChevronRight size={glyph.small} color={c.muted} />
      ) : (
        <View
          style={[
            ui.center,
            {
              width: dim.radio,
              height: dim.radio,
              borderRadius: radius.control,
              borderWidth: 1.4,
              borderColor: selected ? c.green : c.handle,
              backgroundColor: selected ? c.green : c.paper,
            },
          ]}
        >
          {selected && <Check size={glyph.tiny} strokeWidth={3} color={c.white} />}
        </View>
      )}
    </Tap>
  );
}
export function Empty({
  icon: Icon,
  title,
  detail,
  action = 'Browse categories',
  onPress = () => router.navigate('/categories'),
}: {
  icon: LucideIcon;
  title: string;
  detail: string;
  action?: string;
  onPress?: () => void;
}) {
  return (
    <View
      style={[ui.center, { gap: space.md, paddingVertical: dim.preview, paddingHorizontal: space.xl }]}
    >
      <View
        style={[
          ui.center,
          {
            borderRadius: radius.round,
            backgroundColor: c.pale,
            width: dim.empty,
            height: dim.empty,
            marginBottom: space.xs,
          },
        ]}
      >
        <Icon color={c.green} size={glyph.feature} strokeWidth={1.6} />
      </View>
      <T weight="bold" size={textSize.section}>
        {title}
      </T>
      <T
        style={{ textAlign: 'center', maxWidth: dim.copyWidth, lineHeight: textLeading.body }}
        color={c.muted}
      >
        {detail}
      </T>
      <Button small style={{ marginTop: space.md }} title={action} icon={ArrowRight} onPress={onPress} />
    </View>
  );
}
export function Stepper({ qty, set }: { qty: number; set: (q: number) => void }) {
  return (
    <View
      style={[
        ui.row,
        { borderRadius: radius.control, borderWidth: 1, borderColor: c.line, backgroundColor: c.paper },
      ]}
    >
      <IconButton
        icon={Minus}
        size={glyph.tiny}
        diameter={dim.mini}
        disabled={qty <= 1}
        label="Decrease quantity"
        onPress={() => set(qty - 1)}
      />
      <T weight="bold" style={{ minWidth: dim.radio, textAlign: 'center' }}>
        {qty}
      </T>
      <IconButton
        icon={Plus}
        size={glyph.tiny}
        diameter={dim.mini}
        label="Increase quantity"
        onPress={() => set(qty + 1)}
      />
    </View>
  );
}
