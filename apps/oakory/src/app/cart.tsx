import { textSize, space, dim, radius, glyph } from '@/components/theme';
import { useState } from 'react';
import { Image, Keyboard, ScrollView, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { ArrowRight, ShoppingCart, TicketPercent, Trash2, Truck, X } from 'lucide-react-native';
import {
  ui,
  c,
  T,
  Tap,
  Page,
  Header,
  Bottom,
  IconButton,
  Button,
  Empty,
  Stepper,
} from '@/components/ui';
import { Summary } from '@/components/purchase';
import { detail } from '@/components/products';
import { byId } from '@/lib/catalog';
import { photos } from '@/lib/photos';
import { useShop } from '@/lib/shop';
import { totals, money, deliveryMin, itemCount } from '@/lib/purchase';

function Discount() {
  const { promo, update } = useShop();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  function apply() {
    Keyboard.dismiss();
    if (code.trim().toUpperCase() !== 'OAK10') {
      setError(true);
      return;
    }
    setError(false);
    update({ promo: true });
  }
  return promo ? (
    <View
      style={[
        ui.row,
        {
          backgroundColor: c.pale,
          borderRadius: radius.photo,
          paddingLeft: space.md,
          paddingRight: space.xs,
          gap: space.sm,
          paddingVertical: space.xs,
        },
      ]}
    >
      <TicketPercent color={c.green} size={glyph.base} />
      <T color={c.green} weight="semi" style={ui.grow}>
        OAK10 applied · 10% off
      </T>
      <IconButton
        label="Remove discount"
        size={glyph.small}
        icon={X}
        onPress={() => {
          update({ promo: false });
          setCode('');
        }}
      />
    </View>
  ) : (
    <View style={{ gap: space.sm }}>
      <View style={[ui.row, { gap: space.sm }]}>
        <TextInput
          placeholder="Promo code"
          placeholderTextColor={c.muted}
          autoCapitalize="characters"
          autoCorrect={false}
          accessibilityLabel="Promo code"
          value={code}
          onChangeText={(s) => {
            setCode(s);
            setError(false);
          }}
          onSubmitEditing={apply}
          style={[ui.field, ui.grow]}
        />
        <Button disabled={!code.trim()} small outline title="Apply" onPress={apply} />
      </View>
      <T color={error ? c.red : c.muted} size={textSize.small}>
        {error ? 'Invalid code. Try OAK10.' : 'Use OAK10 for 10% off merchandise.'}
      </T>
    </View>
  );
}
export default function Cart() {
  const { cart, promo, setQty, clear } = useShop(),
    n = itemCount(cart);
  const { total, subtotal } = totals(cart, promo);
  return (
    <Page>
      <Header
        title="My cart"
        cart={false}
        right={
          <T size={textSize.meta} color={c.muted}>
            {n} {n === 1 ? 'item' : 'items'}
          </T>
        }
      />
      {n ? (
        <>
          <ScrollView
            contentContainerStyle={[ui.section, { gap: space.md, paddingTop: space.xs }]}
            keyboardShouldPersistTaps="handled"
            automaticallyAdjustKeyboardInsets
            showsVerticalScrollIndicator={false}
          >
            <View
              style={[
                ui.row,
                {
                  gap: space.sm,
                  padding: space.md,
                  borderRadius: radius.photo,
                  backgroundColor: c.pale,
                },
              ]}
            >
              <Truck size={glyph.base} color={c.green} />
              <T weight="semi" size={textSize.meta} color={c.green} style={ui.grow}>
                {subtotal >= deliveryMin
                  ? 'Standard delivery is free.'
                  : 'Add ' + money(deliveryMin - subtotal) + ' for free delivery.'}
              </T>
            </View>
            {cart.map(({ id, qty }) => (
              <View key={id} style={[ui.separated, ui.row, { paddingTop: space.xs }]}>
                <Tap onPress={() => detail(id)} label={'View ' + byId[id].name}>
                  <Image
                    source={photos[id]}
                    style={{
                      width: dim.cartImage,
                      height: dim.cartHeight,
                      borderRadius: radius.control,
                    }}
                  />
                </Tap>
                <View style={[ui.grow, { gap: space.xs }]}>
                  <Tap onPress={() => detail(id)}>
                    <T weight="bold" size={textSize.action}>
                      {byId[id].name}
                    </T>
                  </Tap>
                  <T color={c.muted} size={textSize.small}>
                    {byId[id].finish}
                  </T>
                  <T size={textSize.action} weight="bold">
                    {money(byId[id].price * qty)}
                  </T>
                  <View style={[ui.spread, { marginTop: space.tight }]}>
                    <Stepper qty={qty} set={(q) => setQty(id, q)} />
                    <IconButton
                      label={'Remove ' + byId[id].name}
                      icon={Trash2}
                      color={c.muted}
                      diameter={dim.mini}
                      size={glyph.small}
                      onPress={() => setQty(id, 0)}
                    />
                  </View>
                </View>
              </View>
            ))}
            <Discount />
            <Summary lines={cart} promo={promo} />
          </ScrollView>
          <Bottom>
            <Button
              title={'Checkout  ·  ' + money(total)}
              icon={ArrowRight}
              onPress={() => {
                clear();
                router.push('/checkout');
              }}
            />
          </Bottom>
        </>
      ) : (
        <Empty
          icon={ShoppingCart}
          title="Your cart is empty"
          detail="Browse by room or choose a piece from your favorites."
        />
      )}
    </Page>
  );
}
