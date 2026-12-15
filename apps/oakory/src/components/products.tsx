import { textSize, space, dim, radius, glyph } from '@/components/theme';
import { Image, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight, Heart, ShoppingCart } from 'lucide-react-native';
import { c, ui, T, Tap, useSize, Bottom, Button } from './ui';
import { type Id, type Product } from '@/lib/catalog';
import { photos } from '@/lib/photos';
import { useShop } from '@/lib/shop';
import { money, itemCount, totals } from '@/lib/purchase';
export function browse(title: string, filters = false) {
  router.push({ pathname: '/browse', params: { title, ...(filters ? { filter: 'open' } : {}) } });
}
export function detail(id: Id) {
  router.push({ pathname: '/product', params: { id } });
}
export function Favorite({ product: p, large = false }: { product: Product; large?: boolean }) {
  const { favorites, favorite } = useShop(),
    active = favorites.includes(p.id);
  const size = large ? dim.mark : space.group;
  return (
    <Tap
      label={(active ? 'Remove from favorites, ' : 'Favorite ') + p.name}
      hitSlop={space.sm}
      accessibilityState={{ selected: active }}
      onPress={() => favorite(p.id)}
      style={[
        ui.center,
        { width: size, height: size, backgroundColor: c.overlay, borderRadius: size / 2 },
      ]}
    >
      <Heart
        color={active ? c.green : c.ink}
        strokeWidth={1.9}
        fill={active ? c.green : 'transparent'}
        size={large ? glyph.nav : glyph.small}
      />
    </Tap>
  );
}
function ProductCard({
  product: p,
  home,
  onOpen,
}: {
  product: Product;
  home: boolean;
  onOpen?: () => void;
}) {
  const { add } = useShop();
  const { compact } = useSize();
  return (
    <View style={s.card}>
      <Tap
        label={[p.name, p.finish, money(p.price)].join(', ')}
        onPress={() => {
          onOpen?.();
          detail(p.id);
        }}
      >
        <View
          style={{
            width: '100%',
            aspectRatio: home ? 1.11 : 1,
            borderRadius: radius.photo,
            overflow: 'hidden',
            backgroundColor: c.cream,
          }}
        >
          <Image source={photos[p.id]} style={{ width: '100%', height: '100%' }} />
        </View>
        {p.fresh && (
          <View style={s.badge}>
            <T size={textSize.caption} weight="semi" color={c.white}>
              New
            </T>
          </View>
        )}
        <View style={{ gap: space.xs, paddingTop: space.sm, paddingBottom: space.xs }}>
          <T weight="semi" size={compact ? textSize.meta : textSize.body} numberOfLines={2}>
            {p.name}
          </T>
          <T size={textSize.small} color={c.muted} style={{ paddingRight: dim.mark }} numberOfLines={1}>
            {p.finish}
          </T>
          <T
            size={compact ? textSize.action : textSize.price}
            weight="bold"
            style={{ paddingRight: dim.mark }}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {money(p.price)}
          </T>
        </View>
      </Tap>
      <View style={{ position: 'absolute', top: space.sm, right: space.sm }}>
        <Favorite product={p} />
      </View>
      <Tap
        label={'Add ' + p.name + ' to cart'}
        onPress={() => add(p.id)}
        hitSlop={space.sm}
        style={[ui.center, s.add]}
      >
        <ShoppingCart color={c.white} strokeWidth={1.8} size={glyph.small} />
      </Tap>
    </View>
  );
}
export function Grid({
  items,
  home = false,
  onOpen,
}: {
  items: Product[];
  home?: boolean;
  onOpen?: () => void;
}) {
  return (
    <View style={{ gap: space.md }}>
      {items.map(
        (p, i) =>
          i % 2 === 0 && (
            <View key={p.id} style={{ flexDirection: 'row', gap: space.md }}>
              <ProductCard product={p} home={home} onOpen={onOpen} />
              {items[i + 1] ? (
                <ProductCard product={items[i + 1]} home={home} onOpen={onOpen} />
              ) : (
                <View style={ui.grow} />
              )}
            </View>
          ),
      )}
    </View>
  );
}
export function CartPreview() {
  const { cart, promo, clear } = useShop(),
    count = itemCount(cart);
  if (!count) return null;
  const { subtotal, discount } = totals(cart, promo);
  return (
    <Bottom style={[ui.row, { gap: space.md }]}>
      <Image
        source={photos[cart[0].id]}
        style={{ width: dim.button, height: dim.button, borderRadius: radius.control }}
      />
      <View style={ui.grow}>
        <T size={textSize.small} weight="semi">
          {count} {count === 1 ? 'Item' : 'Items'} in Cart
        </T>
        <T size={textSize.subhead} weight="bold" numberOfLines={1} adjustsFontSizeToFit>
          {money(subtotal - discount)}
        </T>
      </View>
      <Button
        small
        title="View Cart"
        icon={ArrowRight}
        onPress={() => {
          clear();
          router.push('/cart');
        }}
      />
    </Bottom>
  );
}
const s = StyleSheet.create({
  card: { flex: 1 },
  add: {
    position: 'absolute',
    bottom: space.xs,
    right: 0,
    width: dim.mini,
    height: dim.mini,
    borderRadius: radius.hero,
    backgroundColor: c.olive,
  },
  badge: {
    position: 'absolute',
    top: space.sm,
    left: space.sm,
    borderRadius: radius.control,
    paddingHorizontal: space.md,
    paddingVertical: space.xs,
    backgroundColor: c.green,
  },
});
