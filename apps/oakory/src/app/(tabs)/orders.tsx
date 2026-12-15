import { textSize, space, dim, radius, glyph } from '@/components/theme';
import { useState } from 'react';
import { Image, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { ChevronRight, Package } from 'lucide-react-native';
import { ui, c, T, Tap, Page, Header, Chip, Empty } from '@/components/ui';
import { useShop } from '@/lib/shop';
import { dateString, itemCount, money, totals } from '@/lib/purchase';
import { photos } from '@/lib/photos';
import { byId } from '@/lib/catalog';
export default function Orders() {
  const { orders } = useShop();
  const [tab, setTab] = useState('All');
  const shown = orders.filter(
    (o) =>
      tab === 'All' ||
      (tab === 'Active' ? ['Processing', 'In transit'].includes(o.status) : tab === o.status),
  );
  return (
    <Page>
      <Header title="My orders" root />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[ui.section, { gap: space.md, paddingTop: space.xs }]}
      >
        <View style={[ui.row, { gap: space.sm, flexWrap: 'wrap' }]}>
          {['All', 'Active', 'Delivered', 'Canceled'].map((name) => (
            <Chip
              key={name}
              title={name}
              style={{ paddingHorizontal: space.sm }}
              active={name === tab}
              onPress={() => setTab(name)}
            />
          ))}
        </View>
        {shown.map((order) => {
          const n = itemCount(order.lines),
            first = order.lines[0].id;
          const canceled = order.status === 'Canceled';
          return (
            <Tap
              key={order.number}
              style={ui.separated}
              onPress={() => router.push({ pathname: '/order', params: { number: order.number } })}
            >
              <View style={ui.spread}>
                <View style={{ gap: space.tight }}>
                  <T weight="bold" size={textSize.price}>
                    #{order.number}
                  </T>
                  <T color={c.muted} size={textSize.small}>
                    {dateString(order.date)}
                  </T>
                </View>
                <View
                  style={{
                    backgroundColor: canceled ? c.cream : c.pale,
                    paddingVertical: space.xs,
                    paddingHorizontal: space.md,
                    borderRadius: radius.hero,
                  }}
                >
                  <T weight="bold" size={textSize.small} color={canceled ? c.red : c.green}>
                    {order.status}
                  </T>
                </View>
              </View>

              <View style={[ui.row, { gap: space.md }]}>
                <Image
                  source={photos[first]}
                  style={{ width: dim.thumb, height: dim.thumb, borderRadius: radius.control }}
                />
                <View style={[ui.grow, { gap: space.xs }]}>
                  <T weight="semi" numberOfLines={1}>
                    {byId[first].name}
                    {order.lines.length > 1 ? ' + ' + (order.lines.length - 1) : ''}
                  </T>
                  <T color={c.muted} size={textSize.meta}>
                    {n} {n === 1 ? 'item' : 'items'} ·{' '}
                    {money(totals(order.lines, order.promo, order.express).total)}
                  </T>
                </View>
                <ChevronRight size={glyph.base} color={c.ink} />
              </View>
            </Tap>
          );
        })}
        {!shown.length && (
          <Empty
            icon={Package}
            title="No matching orders"
            detail="Choose another status to see more orders."
            action="Show All Orders"
            onPress={() => setTab('All')}
          />
        )}
      </ScrollView>
    </Page>
  );
}
