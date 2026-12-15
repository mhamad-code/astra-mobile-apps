import { textSize, space, dim, radius, glyph, textLeading } from '@/components/theme';
import { useState } from 'react';
import { Image, Modal, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import {
  X,
  ChevronLeft,
  Expand,
  ShoppingCart,
  Truck,
  RotateCcw,
  Plus,
  Minus,
} from 'lucide-react-native';
import { byId, catalog, type Id } from '@/lib/catalog';
import { photos } from '@/lib/photos';
import { useShop } from '@/lib/shop';
import { money, deliveryMin } from '@/lib/purchase';
import { Favorite, Grid } from '@/components/products';
import {
  ui,
  c,
  Page,
  CartIcon,
  T,
  Tap,
  Stepper,
  Bottom,
  Button,
  IconButton,
  Heading,
  goBack,
  useSize,
} from '@/components/ui';

export default function ProductDetails() {
  const { id } = useLocalSearchParams<{ id: Id }>();
  const p = byId[id];
  const { width, pad } = useSize();
  const { top } = useSafeAreaInsets();
  const { add } = useShop();
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [open, setOpen] = useState(false);
  if (!Object.hasOwn(byId, id)) return <Redirect href="/" />;
  const related = catalog
    .filter((x) => x.id !== id && x.rooms.includes(p.rooms[0]))
    .sort((a, b) => Number(b.kind === p.kind) - Number(a.kind === p.kind))
    .slice(0, 2);
  const size = width - 2 * pad;
  const care =
    p.kind === 'Sofas' || p.kind === 'Chairs' || p.kind === 'Beds'
      ? 'Vacuum gently with a soft brush. Blot spills with a clean cloth and keep out of direct sunlight.'
      : p.kind === 'Lighting'
        ? 'Unplug and let the lamp cool before dusting with a dry, soft cloth.'
        : 'Dust with a soft cloth. Wipe spills promptly and keep harsh cleaners away from the finish.';
  return (
    <Page>
      <View style={[ui.spread, { height: dim.preview, paddingHorizontal: pad }]}>
        <IconButton
          label="Go back"
          icon={ChevronLeft}
          size={glyph.nav}
          style={{ marginLeft: -space.md }}
          onPress={goBack}
        />
        <T size={textSize.subhead} weight="bold">
          {p.kind}
        </T>
        <CartIcon />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: pad, paddingBottom: space.group, gap: space.gutter }}
      >
        <View>
          <Tap label="Enlarge product photo" onPress={() => setZoom(true)}>
            <Image
              source={photos[id]}
              style={{ width: size, height: size, borderRadius: radius.sheet }}
            />
            <View
              style={[
                ui.center,
                {
                  position: 'absolute',
                  bottom: space.md,
                  right: space.md,
                  backgroundColor: c.paper,
                  borderRadius: radius.hero,
                  width: dim.mini,
                  height: dim.mini,
                },
              ]}
            >
              <Expand size={glyph.tiny} color={c.ink} />
            </View>
          </Tap>
          <View style={{ position: 'absolute', right: space.md, top: space.md }}>
            <Favorite product={p} large />
          </View>
        </View>
        <View style={{ gap: space.sm }}>
          <T size={textSize.display} weight="bold">
            {p.name}
          </T>
          <View style={ui.spread}>
            <T weight="bold" color={c.green} size={textSize.section}>
              {money(p.price)}
            </T>
            <T weight="medium" size={textSize.meta}>
              {p.finish}
            </T>
          </View>
          <T style={{ lineHeight: textLeading.body, marginTop: space.xs }} color={c.muted}>
            {p.description}
          </T>
        </View>
        <View style={ui.box}>
          {[
            ['Material', p.material],
            ['Width × depth × height', p.size],
          ].map(([key, val]) => (
            <View style={[ui.spread, { flexWrap: 'wrap', gap: space.sm }]} key={key}>
              <T color={c.muted} size={textSize.meta}>
                {key}
              </T>
              <T weight="semi" size={textSize.meta}>
                {val}
              </T>
            </View>
          ))}
          <View style={ui.line} />
          <Tap
            accessibilityState={{ expanded: open }}
            style={[ui.spread, { minHeight: dim.mark }]}
            hitSlop={space.sm}
            onPress={() => setOpen(!open)}
          >
            <T weight="semi">Care instructions</T>
            {open ? (
              <Minus size={glyph.small} color={c.ink} />
            ) : (
              <Plus size={glyph.small} color={c.ink} />
            )}
          </Tap>
          {open && (
            <T size={textSize.meta} color={c.muted} style={{ lineHeight: textLeading.meta }}>
              {care}
            </T>
          )}
        </View>
        <View style={{ gap: space.xs, paddingHorizontal: space.tight }}>
          <Tap
            onPress={() => router.push('/help')}
            style={[ui.row, { gap: space.sm, minHeight: dim.mark }]}
          >
            <Truck size={glyph.base} color={c.green} />
            <T size={textSize.meta} weight="medium">
              {p.price * qty >= deliveryMin
                ? 'Free standard delivery'
                : 'Free delivery on orders of $199+'}{' '}
              · 3–5 days
            </T>
          </Tap>
          <Tap
            onPress={() => router.push('/help?section=2')}
            style={[ui.row, { gap: space.sm, minHeight: dim.mark }]}
          >
            <RotateCcw size={glyph.base} color={c.green} />
            <T size={textSize.meta} weight="medium">
              30-day returns on unused items
            </T>
          </Tap>
        </View>
        <Heading title="You May Also Like" />
        <Grid items={related} />
      </ScrollView>
      <Bottom style={[ui.row, { gap: space.md }]}>
        <Stepper qty={qty} set={setQty} />
        <Button
          title={qty === 1 ? 'Add to cart' : 'Add · ' + money(p.price * qty)}
          style={ui.grow}
          icon={ShoppingCart}
          onPress={() => {
            add(id, qty);
            setQty(1);
          }}
        />
      </Bottom>
      <Modal visible={zoom} onRequestClose={() => setZoom(false)} animationType="fade">
        <View style={[ui.page, ui.center, { backgroundColor: c.photo }]}>
          <ScrollView
            maximumZoomScale={3}
            minimumZoomScale={1}
            contentContainerStyle={[ui.center, { flexGrow: 1 }]}
          >
            <Image style={{ width, height: width }} source={photos[id]} />
          </ScrollView>
          <IconButton
            label="Close photo"
            icon={X}
            style={{
              position: 'absolute',
              right: space.gutter,
              top: top + space.md,
              backgroundColor: c.paper,
            }}
            onPress={() => setZoom(false)}
          />
        </View>
      </Modal>
    </Page>
  );
}
