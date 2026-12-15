import { tracking, textSize, space, dim, radius, glyph, textLeading } from '@/components/theme';
import { useReducedMotion } from 'react-native-reanimated';
import { useRef, useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowRight,
  ArrowLeft,
  Menu,
  Search,
  SlidersHorizontal,
  Truck,
  Leaf,
  LayoutGrid,
  CircleHelp,
  Package,
  Heart,
} from 'lucide-react-native';
import {
  Page,
  T,
  ui,
  c,
  Brand,
  CartIcon,
  Row,
  IconButton,
  Chip,
  Tap,
  Heading,
  Sheet,
  useSize,
} from '@/components/ui';
import { Grid, browse } from '@/components/products';
import { rooms, collection } from '@/lib/catalog';

const slides = [
  {
    title: 'The reading\ncorner',
    sub: 'Bouclé chairs and\noak tables.',
    room: 'Living Room',
    source: require('../../../assets/living.jpg'),
  },
  {
    title: 'Bedside\nessentials',
    sub: 'Soft lighting and\noak storage.',
    room: 'Bedroom',
    source: require('../../../assets/bedroom.jpg'),
  },
  {
    title: 'A table\nfor four',
    sub: 'Round tables and\nwoven seats.',
    room: 'Dining',
    source: require('../../../assets/dining.jpg'),
  },
];
function Banner() {
  const { width, pad } = useSize(),
    w = width - pad * 2;
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const scroll = useRef<React.ElementRef<typeof ScrollView>>(null);
  const scale = w / dim.bannerWidth;
  function select(i: number) {
    setActive(i);
    scroll.current?.scrollTo({ x: i * w, animated: !reduced });
  }
  return (
    <View>
      <ScrollView
        ref={scroll}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{ width: w, borderRadius: radius.hero }}
        onMomentumScrollEnd={(e) =>
          setActive(Math.max(0, Math.min(2, Math.round(e.nativeEvent.contentOffset.x / w))))
        }
      >
        {slides.map(({ title, sub, room, source }, i) => (
          <Tap
            key={room}
            label={'Shop ' + room}
            onPress={() => browse(room)}
            style={{
              width: w,
              height: w * 0.584,
              backgroundColor: c.green,
              overflow: 'hidden',
              borderRadius: radius.hero,
              justifyContent: 'center',
              paddingLeft: space.section * scale,
            }}
          >
            <Image source={source} style={{ ...StyleSheet.absoluteFill, width: w, height: w * 0.584 }} />
            <LinearGradient
              colors={i === 0 ? c.livingGradient : c.warmGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 0.68, y: 0 }}
              style={StyleSheet.absoluteFill}
            />
            <T
              color={c.white}
              size={textSize.display * scale}
              weight="bold"
              maxFontSizeMultiplier={1.06}
              style={{ lineHeight: textLeading.display * scale, letterSpacing: tracking.title * scale }}
            >
              {title}
            </T>
            <T
              color={c.paper}
              size={textSize.meta * scale}
              weight="medium"
              maxFontSizeMultiplier={1.05}
              style={{ marginTop: space.sm * scale, lineHeight: textLeading.small * scale }}
            >
              {sub}
            </T>
            <View
              style={[
                ui.row,
                {
                  backgroundColor: c.paper,
                  borderRadius: radius.control * scale,
                  gap: space.sm * scale,
                  marginTop: space.lg * scale,
                  paddingHorizontal: space.lg * scale,
                  height: dim.mini * scale,
                  alignSelf: 'flex-start',
                },
              ]}
            >
              <T weight="bold" size={textSize.meta * scale} maxFontSizeMultiplier={1.05}>
                {i === 0 ? 'Shop living' : i === 1 ? 'Shop bedroom' : 'Shop dining'}
              </T>
              <ArrowRight color={c.ink} size={glyph.tiny * scale} strokeWidth={2.1} />
            </View>
          </Tap>
        ))}
      </ScrollView>
      <View style={[ui.row, ui.center, { height: dim.mini }]}>
        {slides.map(({ room }, i) => (
          <Tap
            key={room}
            label={room + ' banner'}
            accessibilityState={{ selected: i === active }}
            onPress={() => select(i)}
            style={[ui.center, { width: dim.mini, height: dim.mini }]}
          >
            <View
              style={{
                width: dim.dot,
                height: dim.dot,
                borderRadius: radius.small,
                backgroundColor: i === active ? c.green : c.dot,
              }}
            />
          </Tap>
        ))}
      </View>
    </View>
  );
}
export default function Home() {
  const { pad, compact } = useSize();
  const [menu, setMenu] = useState(false);
  const reduced = useReducedMotion();
  const feed = useRef<React.ElementRef<typeof ScrollView>>(null);
  function visit(path: '/categories' | '/orders' | '/favorites' | '/help') {
    setMenu(false);
    router.navigate(path);
  }
  return (
    <Page>
      <View style={[ui.spread, { paddingHorizontal: pad, height: dim.bar }]}>
        <IconButton
          label="Open menu"
          icon={Menu}
          onPress={() => setMenu(true)}
          size={glyph.nav}
          diameter={dim.mark}
          style={{ marginLeft: -space.xs }}
        />
        <Brand />
        <CartIcon />
      </View>
      <ScrollView
        ref={feed}
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: space.group }}
      >
        <View style={[ui.row, { marginHorizontal: pad, marginTop: space.tight, gap: space.sm }]}>
          <Tap
            label="Search furniture"
            onPress={() => router.push('/search')}
            style={[s.search, ui.row, ui.grow]}
          >
            <Search size={glyph.base} color={c.ink} strokeWidth={1.8} />
            <T size={textSize.meta} color={c.muted} numberOfLines={1}>
              Search furniture and decor
            </T>
          </Tap>
          <IconButton
            label="Filter products"
            icon={SlidersHorizontal}
            onPress={() => browse('All Products', true)}
            size={glyph.base}
            diameter={dim.mark}
            style={[s.search, ui.center, { paddingHorizontal: 0 }]}
          />
        </View>
        <View
          style={[
            ui.row,
            {
              gap: compact ? space.xs : space.sm,
              paddingHorizontal: pad,
              paddingTop: space.md,
              paddingBottom: space.lg,
            },
          ]}
        >
          {['All', ...rooms.slice(0, 4)].map((room) => (
            <Chip
              key={room}
              title={room}
              active={room === 'All'}
              style={{
                height: dim.chip,
                flexGrow: 1,
                flexShrink: 1,
                paddingHorizontal: compact ? space.tight : space.xs,
              }}
              onPress={() => (room === 'All' ? browse('All Products') : browse(room))}
            />
          ))}
        </View>
        <View style={{ paddingHorizontal: pad }}>
          <Banner />
          <View style={{ gap: space.sm, marginTop: space.tight }}>
            <Heading title="Our Picks" onPress={() => browse('Our Picks')} />
            <Grid items={collection('Our Picks').slice(0, 2)} home />
          </View>
          <Tap
            onPress={() => router.push('/help')}
            style={[
              ui.row,
              ui.center,
              {
                gap: space.sm,
                paddingVertical: space.lg,
                marginTop: space.xl,
                borderTopWidth: 1,
                borderBottomWidth: 1,
                borderColor: c.line,
              },
            ]}
          >
            <Truck size={glyph.base} color={c.green} />
            <T weight="medium" size={textSize.meta}>
              Free delivery on orders of $199 or more
            </T>
          </Tap>
          <View style={{ gap: space.md, marginTop: space.section }}>
            <Heading title="New Arrivals" onPress={() => browse('New Arrivals')} />
            <Grid items={collection('New Arrivals').slice(0, 4)} />
          </View>
          <Tap
            style={[ui.row, ui.center, { gap: space.sm, paddingTop: space.section }]}
            onPress={() => feed.current?.scrollTo({ y: 0, animated: !reduced })}
          >
            <ArrowLeft style={{ transform: [{ rotate: '90deg' }] }} size={glyph.tiny} color={c.green} />
            <T weight="semi" size={textSize.meta} color={c.green}>
              Back to top
            </T>
          </Tap>
        </View>
      </ScrollView>
      <Sheet title="Oakory" visible={menu} close={() => setMenu(false)}>
        <View>
          <Row title="Shop by category" icon={LayoutGrid} onPress={() => visit('/categories')} />
          <Row
            title="New arrivals"
            icon={Leaf}
            onPress={() => {
              setMenu(false);
              browse('New Arrivals');
            }}
          />
          <Row title="Favorites" icon={Heart} onPress={() => visit('/favorites')} />
          <Row title="My orders" icon={Package} onPress={() => visit('/orders')} />
          <Row title="Help & returns" icon={CircleHelp} onPress={() => visit('/help')} />
        </View>
      </Sheet>
    </Page>
  );
}
const s = StyleSheet.create({
  search: {
    backgroundColor: c.paper,
    borderWidth: 1,
    borderColor: c.line,
    height: dim.mark,
    borderRadius: radius.photo,
    paddingHorizontal: space.md,
    gap: space.md,
  },
});
