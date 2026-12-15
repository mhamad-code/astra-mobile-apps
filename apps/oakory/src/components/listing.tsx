import { textSize, space, dim, radius, glyph } from '@/components/theme';
import { useState, useRef } from 'react';
import { Keyboard, ScrollView, TextInput, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import {
  ChevronDown,
  ChevronLeft,
  History,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react-native';
import { collection, defaults, prices, results, rooms, sorts, types, type Filters } from '@/lib/catalog';
import { useShop } from '@/lib/shop';
import {
  c,
  ui,
  Page,
  T,
  Header,
  IconButton,
  Tap,
  Sheet,
  Button,
  Chip,
  Row,
  Empty,
  goBack,
  useSize,
  CartIcon,
} from './ui';
import { CartPreview, Grid } from './products';

type Mode = 'Filter' | 'Sort' | 'Price';
export default function Listing({ search = false }: { search?: boolean }) {
  const { title = 'All Products', filter } = useLocalSearchParams<{ title?: string; filter?: string }>();
  const { recent, remember, update } = useShop();
  const { pad, compact } = useSize();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(defaults);
  const [draft, setDraft] = useState(defaults);
  const [mode, setMode] = useState<Mode | null>(filter === 'open' ? 'Filter' : null);
  const list = collection(title);
  const scroll = useRef<React.ElementRef<typeof ScrollView>>(null);
  const items = results(list, filters, query);
  const number = results(list, draft, query).length;
  const room = rooms.find((r) => r === title);
  const count = [
    filters.room,
    filters.kind,
    filters.oak,
    filters.fresh,
    filters.price !== prices[0],
  ].filter(Boolean).length;
  const filtered = count > 0 || filters.sort !== sorts[0];
  const suggest = search && !query.trim() && !filtered;
  function close() {
    setMode(null);
  }
  function apply(newFilters: Filters) {
    setFilters(newFilters);
    close();
    scroll.current?.scrollTo({ y: 0, animated: false });
  }
  function refine(changes: Partial<Filters>) {
    setDraft({ ...draft, ...changes });
  }
  function choose(term: string) {
    Keyboard.dismiss();
    setQuery(term);
    remember(term);
  }
  return (
    <Page>
      {search ? (
        <View
          style={[
            ui.row,
            { paddingHorizontal: pad, paddingTop: space.sm, paddingBottom: space.md, gap: space.sm },
          ]}
        >
          <IconButton
            label="Go back"
            icon={ChevronLeft}
            style={{ marginLeft: -space.md }}
            onPress={goBack}
          />
          <View style={[ui.row, ui.field, ui.grow, { gap: space.sm, paddingRight: space.xs }]}>
            <Search color={c.ink} size={glyph.small} />
            <TextInput
              autoFocus
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="Search the shop"
              accessibilityLabel="Search"
              returnKeyType="search"
              style={[
                ui.field,
                ui.grow,
                { height: dim.mark, paddingHorizontal: 0, borderWidth: 0, fontSize: textSize.meta },
              ]}
              placeholderTextColor={c.muted}
              value={query}
              onChangeText={(q) => {
                setQuery(q);
                scroll.current?.scrollTo({ y: 0, animated: false });
              }}
              onSubmitEditing={() => choose(query)}
            />
            {!!query && (
              <IconButton
                label="Clear search"
                icon={X}
                size={glyph.tiny}
                diameter={dim.status}
                onPress={() => setQuery('')}
              />
            )}
          </View>
          <CartIcon />
        </View>
      ) : (
        <Header
          title={title}
          sub={filtered ? undefined : list.length + (list.length === 1 ? ' piece' : ' pieces')}
        />
      )}
      <View
        style={[
          ui.row,
          {
            gap: compact ? space.sm : space.md,
            paddingHorizontal: pad,
            marginTop: space.tight,
            marginBottom: space.lg,
          },
        ]}
      >
        {(['Filter', 'Sort', 'Price'] as const).map((value) => {
          const active =
            value === 'Filter'
              ? count > 0
              : value === 'Sort'
                ? filters.sort !== sorts[0]
                : filters.price !== prices[0];
          const color = active ? c.white : c.ink;
          return (
            <Tap
              key={value}
              label={value}
              accessibilityState={{ selected: active }}
              onPress={() => {
                Keyboard.dismiss();
                setDraft(filters);
                setMode(value);
              }}
              style={[
                ui.row,
                ui.center,
                {
                  gap: space.xs,
                  height: dim.mark,
                  borderRadius: radius.photo,
                  paddingHorizontal: compact ? space.md : space.lg,
                  borderWidth: 1,
                  borderColor: active ? c.green : c.line,
                  backgroundColor: active ? c.green : c.paper,
                },
              ]}
            >
              {value === 'Filter' && <SlidersHorizontal color={color} size={glyph.tiny} />}
              <T weight="semi" size={textSize.meta} color={color}>
                {value}
                {value === 'Filter' && count > 0 ? ' (' + count + ')' : ''}
              </T>
              {value !== 'Filter' && <ChevronDown size={glyph.tiny} color={color} />}
            </Tap>
          );
        })}
      </View>
      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: pad,
          paddingBottom: space.group,
          paddingTop: space.tight,
          gap: space.lg,
        }}
      >
        {suggest ? (
          <View style={{ gap: space.xl }}>
            {!!recent.length && (
              <View>
                <View style={ui.spread}>
                  <T size={textSize.subhead} weight="bold">
                    Recent searches
                  </T>
                  <Tap onPress={() => update({ recent: [] })}>
                    <T color={c.green} size={textSize.meta} weight="semi">
                      Clear
                    </T>
                  </Tap>
                </View>
                {recent.map((q) => (
                  <Row key={q} title={q} icon={History} onPress={() => choose(q)} />
                ))}
              </View>
            )}
            <View style={{ gap: space.md }}>
              <T size={textSize.subhead} weight="bold">
                Try a search
              </T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
                {['Chairs', 'Oak', 'Coffee table', 'Sofa', 'Lighting', 'Desk'].map((q) => (
                  <Chip key={q} title={q} onPress={() => choose(q)} />
                ))}
              </View>
            </View>
            <T size={textSize.subhead} weight="bold">
              New arrivals
            </T>
            <Grid items={collection('New Arrivals').slice(0, 4)} />
          </View>
        ) : (
          <>
            {(filtered || search) && (
              <View style={ui.spread}>
                <T size={textSize.meta} color={c.muted}>
                  {items.length} {items.length === 1 ? 'result' : 'results'}
                  {filters.sort !== sorts[0] ? '  ·  ' + filters.sort : ''}
                </T>
                {filtered && (
                  <Tap hitSlop={space.sm} onPress={() => apply(defaults)}>
                    <T size={textSize.meta} color={c.green} weight="bold">
                      Reset filters
                    </T>
                  </Tap>
                )}
              </View>
            )}
            {items.length ? (
              <Grid items={items} onOpen={() => remember(query)} />
            ) : (
              <Empty
                icon={SearchX}
                title="No pieces found"
                detail="Try another name, room or price range."
                action="Clear all"
                onPress={() => {
                  setQuery('');
                  apply(defaults);
                }}
              />
            )}
          </>
        )}
      </ScrollView>
      {!search && <CartPreview />}
      <Sheet
        visible={!!mode}
        title={mode === 'Sort' ? 'Sort by' : mode === 'Price' ? 'Price range' : 'Filter'}
        close={close}
        footer={
          mode === 'Filter' && (
            <View style={[ui.row, { gap: space.md }]}>
              <Button outline title="Reset" onPress={() => setDraft(defaults)} />
              <Button
                style={ui.grow}
                title={'Show ' + number + (number === 1 ? ' result' : ' results')}
                onPress={() => apply(draft)}
              />
            </View>
          )
        }
      >
        {mode === 'Sort' ? (
          <View>
            {sorts.map((sort) => (
              <Row
                key={sort}
                title={sort}
                selected={filters.sort === sort}
                onPress={() => apply({ ...filters, sort })}
              />
            ))}
          </View>
        ) : mode === 'Price' ? (
          <View>
            {prices.map((price) => (
              <Row
                key={price}
                title={price}
                selected={filters.price === price}
                onPress={() => apply({ ...filters, price })}
              />
            ))}
          </View>
        ) : (
          <>
            {!room && (
              <Group
                title="Room"
                labels={rooms}
                current={draft.room}
                onChange={(r) => refine({ room: draft.room === r ? undefined : r })}
              />
            )}
            {!types.some((t) => title === t) && (
              <Group
                title="Product type"
                labels={types.filter((k) => list.some((p) => p.kind === k))}
                current={draft.kind}
                onChange={(k) => refine({ kind: draft.kind === k ? undefined : k })}
              />
            )}
            <Group
              title="Price range"
              labels={prices}
              current={draft.price}
              onChange={(price) => refine({ price })}
            />
            <View style={{ gap: space.sm }}>
              <T weight="bold" size={textSize.action}>
                Highlights
              </T>
              <View style={[ui.row, { gap: space.sm, flexWrap: 'wrap' }]}>
                <Chip
                  title="Oak furniture"
                  active={draft.oak}
                  onPress={() => refine({ oak: !draft.oak })}
                />
                <Chip
                  title="New arrivals"
                  active={draft.fresh}
                  onPress={() => refine({ fresh: !draft.fresh })}
                />
              </View>
            </View>
          </>
        )}
      </Sheet>
    </Page>
  );
}
function Group<V extends string>({
  title,
  labels,
  current,
  onChange,
}: {
  title: string;
  labels: readonly V[];
  current?: V;
  onChange: (v: V) => void;
}) {
  return (
    <View style={{ gap: space.sm }}>
      <T size={textSize.action} weight="bold">
        {title}
      </T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
        {labels.map((v) => (
          <Chip key={v} active={current === v} title={v} onPress={() => onChange(v)} />
        ))}
      </View>
    </View>
  );
}
