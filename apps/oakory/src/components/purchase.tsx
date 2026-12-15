import { textSize, space, dim, radius, glyph } from '@/components/theme';
import { Image, View } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { byId } from '@/lib/catalog';
import { photos } from '@/lib/photos';
import { type Line, money, totals } from '@/lib/purchase';
import { ui, T, c, Tap } from './ui';
import { detail } from './products';

export function Summary({
  lines,
  promo,
  express = false,
}: {
  lines: Line[];
  promo: boolean;
  express?: boolean;
}) {
  const { subtotal, discount, delivery, total } = totals(lines, promo, express);
  return (
    <View style={ui.box}>
      <View style={ui.spread}>
        <T color={c.muted}>Subtotal</T>
        <T weight="medium">{money(subtotal)}</T>
      </View>
      {promo && (
        <View style={ui.spread}>
          <T color={c.green}>OAK10 · 10% off</T>
          <T color={c.green} weight="medium">
            −{money(discount)}
          </T>
        </View>
      )}
      <View style={ui.spread}>
        <T color={c.muted}>{express ? 'Express' : 'Standard'} delivery</T>
        <T color={delivery ? c.ink : c.green} weight="semi">
          {delivery ? money(delivery) : 'Free'}
        </T>
      </View>
      <View style={ui.line} />
      <View style={ui.spread}>
        <T weight="bold" size={textSize.subhead}>
          Total
        </T>
        <T weight="bold" size={textSize.subhead}>
          {money(total)}
        </T>
      </View>
    </View>
  );
}
export function OrderLines({ lines }: { lines: Line[] }) {
  return (
    <View style={ui.separated}>
      {lines.map(({ id, qty }) => (
        <Tap onPress={() => detail(id)} key={id} style={[ui.row, { gap: space.sm }]}>
          <Image
            source={photos[id]}
            style={{ height: dim.preview, width: dim.preview, borderRadius: radius.control }}
          />
          <View style={[ui.grow, { gap: space.xs }]}>
            <T weight="bold" size={textSize.meta}>
              {byId[id].name}
            </T>
            <T size={textSize.small} color={c.muted}>
              {qty} × {money(byId[id].price)}
            </T>
          </View>
          <T size={textSize.meta} weight="semi">
            {money(byId[id].price * qty)}
          </T>
          <ChevronRight size={glyph.tiny} color={c.muted} />
        </Tap>
      ))}
    </View>
  );
}
