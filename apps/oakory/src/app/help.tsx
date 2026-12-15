import { textSize, space, dim, glyph, textLeading } from '@/components/theme';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { ChevronDown, ChevronUp, Package } from 'lucide-react-native';
import { ui, c, T, Page, Header, Button, Tap } from '@/components/ui';
const questions = [
  [
    'What does delivery cost?',
    'Standard delivery takes 3–5 days and is free on orders of $199 or more before discounts. For smaller orders, it costs $19. Express delivery takes 1–2 days and costs $39.',
  ],
  [
    'How do payments work?',
    'Choose a sample card or pay on delivery at checkout. Oakory is a demo store. No card details are collected, no payment is taken and no items are shipped.',
  ],
  [
    'Can I return an item?',
    'The sample return policy covers unused items in their original condition within 30 days of delivery. The demo does not issue refunds.',
  ],
  [
    'Can I change or cancel an order?',
    'Open My orders and choose any order marked Processing. Tap Cancel order, then confirm. Use Add items to cart to put the items back in your cart and make changes before checking out.',
  ],
  [
    'How do I use a promo code?',
    'Enter OAK10 in your cart and tap Apply to save 10% on merchandise. Delivery charges are separate.',
  ],
  [
    'Where can I see my orders?',
    'Open My Orders and select an order to see the items, delivery status and totals. Demo orders stay on this device. Their shipping status does not update automatically.',
  ],
];
export default function Help() {
  const { section } = useLocalSearchParams<{ section?: string }>();
  const [index, setIndex] = useState(Number(section ?? 0));
  return (
    <Page>
      <Header title="Help & returns" />
      <ScrollView contentContainerStyle={[ui.section, { gap: 0 }]}>
        {questions.map(([q, a], i) => (
          <View key={q} style={ui.separated}>
            <Tap
              accessibilityState={{ expanded: i === index }}
              onPress={() => setIndex(i === index ? -1 : i)}
              style={[ui.row, { gap: space.md, minHeight: dim.mark }]}
            >
              <T weight="semi" size={textSize.action} style={ui.grow}>
                {q}
              </T>
              {i === index ? (
                <ChevronUp size={glyph.small} color={c.ink} />
              ) : (
                <ChevronDown size={glyph.small} color={c.ink} />
              )}
            </Tap>
            {index === i && (
              <T color={c.muted} size={textSize.meta} style={{ lineHeight: textLeading.body }}>
                {a}
              </T>
            )}
          </View>
        ))}
        <Button
          style={{ marginTop: space.sm }}
          icon={Package}
          outline
          title="View orders"
          onPress={() => router.navigate('/orders')}
        />
      </ScrollView>
    </Page>
  );
}
