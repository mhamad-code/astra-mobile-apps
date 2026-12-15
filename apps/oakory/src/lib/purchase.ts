import { byId, type Id } from './catalog.ts';
export type Line = { id: Id; qty: number };
export type Profile = { name: string; email: string; phone: string; street: string; city: string };
export const methods = ['Visa •••• 4242', 'Mastercard •••• 8054', 'Pay on delivery'] as const;
export type Method = (typeof methods)[number];
export type Order = {
  number: string;
  date: number;
  lines: Line[];
  express: boolean;
  promo: boolean;
  address: Profile;
  method: Method;
  status: 'Processing' | 'In transit' | 'Delivered' | 'Canceled';
};
export const deliveryMin = 199;
export const itemCount = (cart: Line[]) => cart.reduce((n, l) => n + l.qty, 0);
export const money = (amount: number) => '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const dateString = (time: number) =>
  new Date(time).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
export function totals(cart: Line[], promo = false, express = false) {
  const subtotal = cart.reduce((n, l) => n + byId[l.id].price * l.qty, 0);
  const discount = promo ? Math.round(subtotal * 10) / 100 : 0;
  const delivery = !cart.length ? 0 : express ? 39 : subtotal >= deliveryMin ? 0 : 19;
  const total = Math.round((subtotal + delivery - discount) * 100) / 100;
  return { subtotal, discount, delivery, total };
}
export function changeQty(cart: Line[], id: Id, qty: number) {
  if (qty <= 0) return cart.filter((l) => l.id !== id);
  return cart.some((l) => l.id === id)
    ? cart.map((l) => (l.id === id ? { id, qty } : l))
    : [...cart, { id, qty }];
}
export const addLines = (cart: Line[], lines: Line[]) =>
  lines.reduce(
    (acc, { id, qty }) => changeQty(acc, id, qty + (acc.find((l) => l.id === id)?.qty ?? 0)),
    cart,
  );
// This local demo stores only the entry choice. No credentials or OAuth tokens.
export type DemoSession = 'Google' | 'Apple' | 'guest';
export type ShopState = {
  session: DemoSession | null;
  cart: Line[];
  favorites: Id[];
  recent: string[];
  orders: Order[];
  profile: Profile;
  method: Method;
  promo: boolean;
};
export function initial(): ShopState {
  const profile = {
    name: 'Avery Morgan',
    email: 'avery@example.com',
    phone: '(503) 555-0142',
    street: '184 Willow Street, Apt 4B',
    city: 'Portland, OR 97205',
  };
  const ago = (days: number) => Date.now() - 86400000 * days;
  return {
    session: null,
    cart: [
      { id: 'luna', qty: 1 },
      { id: 'nova', qty: 1 },
      { id: 'ember', qty: 1 },
    ],
    favorites: ['aria', 'mira', 'cove'],
    recent: [],
    profile,
    method: methods[0],
    promo: false,
    orders: [
      {
        number: 'OK-1048',
        date: ago(2),
        lines: [
          { id: 'wren', qty: 1 },
          { id: 'arc', qty: 1 },
        ],
        express: false,
        promo: false,
        address: profile,
        method: methods[0],
        status: 'In transit',
      },
      {
        number: 'OK-1026',
        date: ago(32),
        lines: [
          { id: 'reed', qty: 1 },
          { id: 'faye', qty: 1 },
        ],
        express: false,
        promo: true,
        address: profile,
        method: methods[1],
        status: 'Delivered',
      },
    ],
  };
}
export function submitOrder(state: ShopState, express: boolean, now = Date.now()): ShopState {
  if (!state.cart.length) return state;
  const order: Order = {
    number: 'OK-' + (1047 + state.orders.length),
    date: now,
    lines: state.cart,
    express,
    promo: state.promo,
    address: state.profile,
    method: state.method,
    status: 'Processing',
  };
  return { ...state, cart: [], promo: false, orders: [order, ...state.orders] };
}
