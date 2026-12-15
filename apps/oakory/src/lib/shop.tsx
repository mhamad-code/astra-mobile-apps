import { createContext, useContext, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Haptics from 'expo-haptics';
import { type Id, byId } from './catalog';
import { type ShopState, type Line, initial, addLines, changeQty, submitOrder } from './purchase';

const storageKey = 'oakory:shop:v1';
function useStore() {
  const [data, setData] = useState<ShopState>(initial);
  const [ready, setReady] = useState(false);
  const [notice, notify] = useState<{ message: string; cart: boolean } | null>(null);
  const [storageError, setStorageError] = useState(false);
  function onStorageError() {
    setStorageError(true);
    notify({ message: 'Storage unavailable. Changes last this session.', cart: false });
  }
  const pending = useRef(Promise.resolve());
  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(storageKey)
      .then((raw) => {
        if (!active || !raw) return;
        const saved: ShopState = JSON.parse(raw);
        if (Array.isArray(saved.cart) && Array.isArray(saved.orders) && saved.profile) {
          // Preserve existing stores created before the sign-in screen was added.
          const { session } = saved;
          setData({
            ...saved,
            session: session === 'Google' || session === 'Apple' || session === 'guest' ? session : null,
          });
        }
      })
      .catch(onStorageError)
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!ready || storageError) return;
    pending.current = pending.current
      .then(() => AsyncStorage.setItem(storageKey, JSON.stringify(data)))
      .catch(onStorageError);
  }, [data, ready, storageError]);
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => notify(null), 2450);
    return () => clearTimeout(t);
  }, [notice]);
  function toast(message: string, cart = false) {
    notify({ message, cart });
    if (Platform.OS !== 'web')
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
  }
  function update(patch: Partial<ShopState>) {
    setData((old) => ({ ...old, ...patch }));
  }
  function favorite(id: Id) {
    setData((old) => ({
      ...old,
      favorites: old.favorites.includes(id)
        ? old.favorites.filter((x) => x !== id)
        : [id, ...old.favorites],
    }));
    if (Platform.OS !== 'web') void Haptics.selectionAsync().catch(() => {});
  }
  function add(id: Id, qty = 1) {
    setData((s) => ({ ...s, cart: addLines(s.cart, [{ id, qty }]) }));
    toast(qty === 1 ? byId[id].name + ' added' : qty + ' added to cart', true);
  }
  function reorder(lines: Line[]) {
    setData((s) => ({ ...s, cart: addLines(s.cart, lines) }));
  }
  function setQty(id: Id, qty: number) {
    setData((s) => {
      const cart = changeQty(s.cart, id, qty);
      return { ...s, cart, promo: cart.length > 0 && s.promo };
    });
  }
  function place(express: boolean) {
    const next = submitOrder(data, express);
    setData(next);
    if (Platform.OS !== 'web' && next !== data)
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    return next.orders[0].number;
  }
  function remember(term: string) {
    if (!term.trim()) return;
    setData((s) => ({
      ...s,
      recent: [
        term.trim(),
        ...s.recent.filter((x) => x.toLowerCase() !== term.trim().toLowerCase()),
      ].slice(0, 5),
    }));
  }
  return {
    ...data,
    ready,
    notice,
    toast,
    clear: () => notify(null),
    add,
    setQty,
    update,
    favorite,
    place,
    reorder,
    remember,
  };
}
const ShopContext = createContext<ReturnType<typeof useStore> | null>(null);
export function ShopProvider({ children }: PropsWithChildren) {
  const shop = useStore();
  return <ShopContext.Provider value={shop}>{children}</ShopContext.Provider>;
}
export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw Error('Missing ShopProvider');
  return value;
}
