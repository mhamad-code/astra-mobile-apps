import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { catalog, collection, defaults, prices, results, rooms } from '../src/lib/catalog.ts';
import {
  addLines,
  changeQty,
  initial,
  itemCount,
  money,
  submitOrder,
  totals,
} from '../src/lib/purchase.ts';

test('Every product has an independent bundled image and a unique ID', () => {
  assert.equal(catalog.length, 18);
  assert.equal(new Set(catalog.map((p) => p.id)).size, catalog.length);
  for (const { id, price } of catalog) {
    assert.ok(existsSync(new URL('../assets/catalog/' + id + '.jpg', import.meta.url)));
    assert.ok(price > 0);
  }
});
test('Curated room order does not hide any matching product', () => {
  for (const room of rooms) {
    const expected = catalog.filter((p) => p.rooms.includes(room));
    const actual = collection(room);
    assert.deepEqual(actual.map((p) => p.id).sort(), expected.map((p) => p.id).sort(), room);
  }
});
test('Search ignores case, handles plurals and matches finishes or materials', () => {
  assert.deepEqual(
    results(catalog, defaults, '  OLIVE chairs ').map((p) => p.id),
    ['wren', 'vale'],
  );
  assert.deepEqual(
    results(catalog, defaults, 'travertine').map((p) => p.id),
    ['riva'],
  );
  assert.equal(results(catalog, defaults, 'unobtainium').length, 0);
});
test('Filters work together, sorting leaves featured order intact', () => {
  const list = collection('Living Room');
  assert.deepEqual(
    results(list, { ...defaults, kind: 'Chairs', oak: true, sort: 'Price high to low' }).map(
      (p) => p.id,
    ),
    ['luna'],
  );
  assert.equal(list[0].id, 'harper');
  assert.equal(results(list, { ...defaults, kind: 'Chairs', oak: true, price: prices[1] }).length, 0);
});
test('Every product belongs to precisely one price band', () => {
  const all = prices.slice(1).flatMap((price) => results(catalog, { ...defaults, price }));
  assert.equal(all.length, catalog.length);
  assert.equal(new Set(all).size, catalog.length);
});
test('Duplicate cart lines merge, changes never mutate a previous cart', () => {
  const line = { id: 'wren', qty: 2 };
  const next = addLines([line], [line]);
  assert.equal(line.qty, 2);
  assert.deepEqual(next, [{ id: 'wren', qty: 4 }]);
  assert.equal(itemCount(changeQty(next, 'wren', 1)), 1);
  assert.deepEqual(changeQty(next, 'wren', 0), []);
});
test('Standard delivery uses the original subtotal and express replaces standard', () => {
  const cart = [{ id: 'nova', qty: 1 }];
  assert.deepEqual(totals(cart), { subtotal: 189, discount: 0, delivery: 19, total: 208 });
  assert.equal(totals([], false, true).total, 0);
  assert.equal(totals([{ id: 'riva', qty: 1 }], true).delivery, 0);
  assert.deepEqual(totals(cart, true, true), {
    subtotal: 189,
    discount: 18.9,
    delivery: 39,
    total: 209.1,
  });
  assert.equal(money(1070.4), '$1,070.40');
});
test('Demo checkout keeps a snapshot, clears the discount and ignores repeat submission', () => {
  const before = { ...initial(), promo: true };
  const after = submitOrder(before, true, 1000);
  const [order] = after.orders;
  assert.equal(order.status, 'Processing');
  assert.equal(order.express, true);
  assert.equal(order.promo, true);
  assert.equal(order.date, 1000);
  assert.equal(after.promo, false);
  assert.deepEqual(order.lines, before.cart);
  assert.deepEqual(after.cart, []);
  assert.equal(after.orders.length, before.orders.length + 1);
  assert.equal(submitOrder(after, false), after);
  assert.equal(itemCount(addLines(after.cart, order.lines)), 3);
});

test('Demo entry starts signed out and retains the local session during checkout', () => {
  assert.equal(initial().session, null);
  for (const session of ['Apple', 'Google', 'guest']) {
    const store = { ...initial(), session };
    const saved = JSON.parse(JSON.stringify(submitOrder(store, false)));
    assert.equal(saved.session, session);
    assert.deepEqual(saved.favorites, store.favorites);
    assert.equal(saved.orders.length, store.orders.length + 1);
    assert.equal('session' in saved.orders[0], false);
  }
});
