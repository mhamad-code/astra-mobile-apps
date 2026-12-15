import { textSize, space, dim, radius, glyph, textLeading } from '@/components/theme';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router, useLocalSearchParams, Redirect } from 'expo-router';
import { Check, ShoppingCart } from 'lucide-react-native';
import { ui, c, T, Page, Header, Button, Bottom, Sheet, Tap } from '@/components/ui';
import { OrderLines, Summary } from '@/components/purchase';
import { useShop } from '@/lib/shop';
import { dateString } from '@/lib/purchase';

const steps = ['Processing', 'In transit', 'Delivered'];
export default function OrderDetails() {
  const { number } = useLocalSearchParams<{ number: string }>();
  const { orders, reorder, update } = useShop();
  const [confirm, setConfirm] = useState(false);
  const order = orders.find((o) => o.number === number);
  if (!order) return <Redirect href="/orders" />;
  const { address, lines, status, method, express, promo } = order;
  const step = steps.indexOf(status);
  function cancel() {
    update({ orders: orders.map((o) => (o.number === number ? { ...o, status: 'Canceled' } : o)) });
    setConfirm(false);
  }
  return (
    <Page>
      <Header title={'Order #' + number} sub={'Placed ' + dateString(order.date)} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[ui.section, { gap: space.md }]}
      >
        {step < 0 ? (
          <T size={textSize.subhead} weight="bold" color={c.red}>
            Order canceled
          </T>
        ) : (
          <View style={{ gap: space.lg }}>
            <T size={textSize.subhead} weight="bold">
              Delivery status · {status}
            </T>
            <View style={{ flexDirection: 'row' }}>
              {steps.map((title, i) => (
                <View
                  key={title}
                  style={[ui.grow, ui.center, { gap: space.xs, zIndex: steps.length - i }]}
                >
                  {i > 0 && (
                    <View
                      style={{
                        position: 'absolute',
                        width: '100%',
                        height: space.tight,
                        backgroundColor: i <= step ? c.green : c.line,
                        left: '-50%',
                        top: (dim.status - space.tight) / 2,
                      }}
                    />
                  )}
                  <View
                    style={[
                      ui.center,
                      {
                        backgroundColor: i <= step ? c.green : c.cream,
                        borderRadius: radius.control,
                        height: dim.status,
                        width: dim.status,
                        zIndex: 2,
                      },
                    ]}
                  >
                    {i <= step && <Check color={c.white} size={glyph.tiny} />}
                  </View>
                  <T weight="semi" color={i <= step ? c.green : c.muted} size={textSize.caption}>
                    {title}
                  </T>
                </View>
              ))}
            </View>
          </View>
        )}
        <OrderLines lines={lines} />
        <View style={ui.box}>
          <T weight="bold" size={textSize.action}>
            {express ? 'Express' : 'Standard'} delivery
          </T>
          <T color={c.muted} style={{ lineHeight: textLeading.body }}>
            {[address.name, address.street, address.city, address.phone].join('\n')}
          </T>
          <View style={ui.line} />
          <T weight="semi">{method}</T>
        </View>
        <Summary lines={lines} promo={promo} express={express} />
        {status === 'Processing' && (
          <Tap style={[ui.center, { minHeight: dim.standard }]} onPress={() => setConfirm(true)}>
            <T color={c.red} weight="semi">
              Cancel order
            </T>
          </Tap>
        )}
      </ScrollView>
      <Bottom>
        <Button
          title="Add items to cart"
          icon={ShoppingCart}
          onPress={() => {
            reorder(lines);
            router.push('/cart');
          }}
        />
      </Bottom>
      <Sheet title="Cancel this order?" visible={confirm} close={() => setConfirm(false)}>
        <T color={c.muted}>This will cancel all items in demo order #{number}.</T>
        <Button title="Keep order" onPress={() => setConfirm(false)} />
        <Button outline danger title="Cancel order" onPress={cancel} />
      </Sheet>
    </Page>
  );
}
