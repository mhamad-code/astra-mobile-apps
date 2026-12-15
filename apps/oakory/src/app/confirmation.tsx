import { textSize, space, dim, radius, glyph, textLeading } from '@/components/theme';
import { ScrollView, View } from 'react-native';
import { useLocalSearchParams, router, Redirect } from 'expo-router';
import { Check, ArrowRight } from 'lucide-react-native';
import { useShop } from '@/lib/shop';
import { ui, Page, T, c, Button, Bottom, Brand } from '@/components/ui';
import { OrderLines } from '@/components/purchase';
import { money, totals } from '@/lib/purchase';
export default function Confirmation() {
  const { number } = useLocalSearchParams<{ number: string }>();
  const order = useShop().orders.find((o) => o.number === number);
  if (!order) return <Redirect href="/orders" />;
  return (
    <Page>
      <ScrollView
        contentContainerStyle={[ui.section, { alignItems: 'center', paddingTop: space.section }]}
      >
        <Brand />
        <View
          style={[
            ui.center,
            {
              backgroundColor: c.pale,
              height: dim.avatar,
              width: dim.avatar,
              borderRadius: radius.round,
            },
          ]}
        >
          <Check size={glyph.feature} color={c.green} />
        </View>
        <View style={{ gap: space.sm, alignItems: 'center' }}>
          <T size={textSize.display} weight="bold">
            Demo order saved
          </T>
          <T
            size={textSize.action}
            style={{ textAlign: 'center', lineHeight: textLeading.large }}
            color={c.muted}
          >
            {order.express ? 'Express' : 'Standard'} delivery · {order.address.city}
            {'\n'}No payment was taken.
          </T>
        </View>
        <View style={{ width: '100%', gap: space.md }}>
          <View style={ui.spread}>
            <T weight="bold" size={textSize.price}>
              #{number}
            </T>
            <T weight="bold" size={textSize.subhead}>
              {money(totals(order.lines, order.promo, order.express).total)}
            </T>
          </View>
          <OrderLines lines={order.lines} />
        </View>
      </ScrollView>
      <Bottom style={{ gap: space.sm }}>
        <Button title="View orders" icon={ArrowRight} onPress={() => router.dismissTo('/orders')} />
        <Button title="Continue shopping" outline onPress={() => router.dismissTo('/')} />
      </Bottom>
    </Page>
  );
}
