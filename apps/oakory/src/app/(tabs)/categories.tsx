import { textSize, space, radius, glyph } from '@/components/theme';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowUpRight,
  Search,
  Armchair,
  Lamp,
  BedDouble,
  Flower2,
  Sofa,
  Table2,
  Archive,
  Shapes,
} from 'lucide-react-native';
import { ui, c, T, Tap, Page, Header, Row, Heading, IconButton } from '@/components/ui';
import { browse } from '@/components/products';
import { photos } from '@/lib/photos';
import { rooms, types } from '@/lib/catalog';
const images = [photos.harper, photos.mira, photos.arlo, photos.ellis];
const icons = [Armchair, Table2, Sofa, Archive, BedDouble, Lamp, Flower2];
export default function Categories() {
  return (
    <Page>
      <Header
        title="Categories"
        root
        right={<IconButton icon={Search} label="Search" onPress={() => router.push('/search')} />}
      />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={ui.section}
      >
        <View style={{ gap: space.md }}>
          <Heading title="By room" action="Shop All" onPress={() => browse('All Products')} />
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              rowGap: space.md,
            }}
          >
            {images.map((source, i) => (
              <Tap
                key={rooms[i]}
                style={{
                  width: '48.3%',
                  aspectRatio: 1.1,
                  borderRadius: radius.hero,
                  overflow: 'hidden',
                }}
                onPress={() => browse(rooms[i])}
              >
                <Image source={source} style={{ width: '100%', height: '100%' }} />
                <LinearGradient
                  style={[
                    StyleSheet.absoluteFill,
                    ui.spread,
                    { alignItems: 'flex-end', padding: space.md },
                  ]}
                  colors={c.roomGradient}
                  locations={[0.3, 0.7, 0.9]}
                >
                  <T
                    weight="bold"
                    size={textSize.price}
                    color={c.white}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={ui.grow}
                  >
                    {rooms[i]}
                  </T>
                  <ArrowUpRight color={c.white} size={glyph.small} />
                </LinearGradient>
              </Tap>
            ))}
          </View>
        </View>
        <View style={{ gap: space.md }}>
          <Heading title="By product type" />
          <View style={{ gap: 0 }}>
            {[...types, 'Decor'].map((name, i) => (
              <View key={name}>
                {i > 0 && <View style={ui.line} />}
                <Row title={name} icon={icons[i] || Shapes} onPress={() => browse(name)} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </Page>
  );
}
