import { textSize, space, glyph } from '@/components/theme';
import { useState, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { CreditCard, MapPin, ShoppingCart, ShieldCheck, Truck, Zap } from 'lucide-react-native';
import { useShop } from '@/lib/shop';
import { totals, money, itemCount } from '@/lib/purchase';
import { ui, Page, Header, Bottom, Button, Row, T, c, Empty } from '@/components/ui';
import { OrderLines, Summary } from '@/components/purchase';
import { AccountEditor, type Editor } from '@/components/account';
export default function Checkout() {
  const { profile, method, cart, promo, place } = useShop();
  const [editing, setEditing] = useState<Editor>();
  const [express, setExpress] = useState(false);
  const placing = useRef(false);
  const { total } = totals(cart, promo, express);
  const standard = totals(cart, promo).delivery;
  function submit() {
    if (placing.current || !cart.length) return;
    placing.current = true;
    const number = place(express);
    router.replace({ pathname: '/confirmation', params: { number } });
  }
  if (!cart.length)
    return (
      <Page>
        <Header title="Checkout" cart={false} />
        <Empty
          title="Your cart is empty"
          icon={ShoppingCart}
          detail="Add a piece before checking out."
        />
      </Page>
    );
  return (
    <Page>
      <Header title="Checkout" cart={false} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[ui.section, { paddingTop: space.tight, gap: space.md }]}
      >
        <View style={[ui.box, { gap: space.tight, paddingVertical: space.xs }]}>
          <Row
            icon={MapPin}
            title="Delivery address"
            note={[profile.name, profile.street, profile.city, profile.phone].join('\n')}
            onPress={() => setEditing('Delivery address')}
          />
          <View style={ui.line} />
          <Row
            icon={CreditCard}
            title="Payment method"
            note={method}
            onPress={() => setEditing('Payment method')}
          />
        </View>
        <T weight="bold" size={textSize.subhead}>
          Delivery speed
        </T>
        <View style={[ui.box, { gap: 1, paddingVertical: space.xs }]}>
          <Row
            icon={Truck}
            title="Standard"
            note={'3–5 days  ·  ' + (standard ? money(standard) : 'Free')}
            selected={!express}
            onPress={() => setExpress(false)}
          />
          <View style={ui.line} />
          <Row
            icon={Zap}
            title="Express"
            note="1–2 days  ·  $39.00"
            selected={express}
            onPress={() => setExpress(true)}
          />
        </View>
        <T weight="bold" size={textSize.subhead}>
          Order summary ({itemCount(cart)})
        </T>
        <OrderLines lines={cart} />
        <Summary lines={cart} promo={promo} express={express} />
      </ScrollView>
      <Bottom style={{ gap: space.md }}>
        <View style={[ui.row, ui.center, { gap: space.xs }]}>
          <ShieldCheck color={c.green} size={glyph.tiny} />
          <T size={textSize.small} color={c.muted}>
            No payment will be taken or items shipped.
          </T>
        </View>
        <Button title={'Place demo order  ·  ' + money(total)} onPress={submit} />
      </Bottom>
      {editing && <AccountEditor mode={editing} close={() => setEditing(undefined)} />}
    </Page>
  );
}
