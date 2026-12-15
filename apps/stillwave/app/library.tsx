import { useState } from 'react'
import {
  ActionSheetIOS,
  ActivityIndicator,
  Alert,
  Platform,
  FlatList,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import * as DocumentPicker from 'expo-document-picker'
import { importTrack } from '../src/catalog'
import { type Track } from '../src/model'
import { commit, tick, usePlayer } from '../src/player'
import { TrackRow } from '../src/TrackRow'
import { Empty, Icon, SheetHeading, Touch } from '../src/ui'
import { layout, size, space, type, useTheme } from '../src/theme'

const filters = ['All songs', 'Favorites', 'Imports'] as const
export default function Library() {
  const { tracks, current, likes, favorite, prioritize, append, forget, chooseTrack } = usePlayer()
  const theme = useTheme()
  const { bottom } = useSafeAreaInsets()
  const router = useRouter()
  const [filter, setFilter] = useState<(typeof filters)[number]>('All songs')
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const term = query.trim().toLocaleLowerCase()
  const pool = tracks.filter((t) =>
    filter === 'Favorites' ? likes.includes(t.id) : filter === 'Imports' ? !!t.file : true,
  )
  const found = pool.filter((t) => (t.title + ' ' + t.artist).toLocaleLowerCase().includes(term))

  async function pickFiles() {
    if (busy) return
    Keyboard.dismiss()
    setBusy(true)
    try {
      const result = await DocumentPicker.getDocumentAsync({
        multiple: true,
        type: 'audio/*',
        copyToCacheDirectory: true,
      })
      if (result.canceled) return
      const imported: Track[] = []
      const skipped: string[] = []
      for (const asset of result.assets) {
        try {
          imported.push(await importTrack(asset, tracks.length + imported.length))
        } catch {
          skipped.push(asset.name)
        }
      }
      if (imported.length) {
        append(imported)
        setFilter('Imports')
        setQuery('')
        commit()
      }
      if (skipped.length)
        Alert.alert(
          'Couldn’t add ' + skipped.join(', '),
          'Try a playable MP3, M4A or WAV file and check your available storage.',
        )
    } catch {
      Alert.alert(
        'Couldn’t open Files',
        'Please try again with an audio file stored on this device.',
      )
    } finally {
      setBusy(false)
    }
  }
  function remove(track: Track) {
    Alert.alert('Remove “' + track.title + '”?', 'The original file will stay on your device.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => forget(track) },
    ])
  }
  function more(track: Track) {
    const saved = likes.includes(track.id)
    const options = [
      {
        title: saved ? 'Remove from favorites' : 'Add to favorites',
        run: () => favorite(track.id),
      },
    ]
    if (track.id !== current.id)
      options.push({ title: 'Play next', run: () => prioritize(track.id) })
    if (track.file) options.push({ title: 'Remove from library', run: () => remove(track) })
    const titles = [...options.map((option) => option.title), 'Cancel']
    if (Platform.OS === 'ios') {
      ActionSheetIOS.showActionSheetWithOptions(
        {
          title: track.title,
          options: titles,
          cancelButtonIndex: titles.length - 1,
          destructiveButtonIndex: track.file ? titles.length - 2 : undefined,
        },
        (i) => options[i]?.run(),
      )
    } else {
      Alert.alert(
        track.title,
        track.artist,
        options.map((option) => ({ text: option.title, onPress: option.run })),
        { cancelable: true },
      )
    }
  }

  return (
    <FlatList
      style={layout.fill}
      data={found}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      contentContainerStyle={{ paddingBottom: bottom + space.page }}
      automaticallyAdjustKeyboardInsets
      ListHeaderComponent={
        <>
          <SheetHeading
            title="Library"
            action={
              <Touch
                label="Import music"
                disabled={busy}
                onPress={pickFiles}
                inner={[layout.circle, { backgroundColor: theme.text }]}
              >
                {busy ? (
                  <ActivityIndicator color={theme.bg} />
                ) : (
                  <Icon name="plus" color={theme.bg} />
                )}
              </Touch>
            }
          />
          <View style={styles.tools}>
            <View style={[layout.row, styles.search, { backgroundColor: theme.field }]}>
              <Icon name="search" color={theme.muted} side={size.label} />
              <TextInput
                accessibilityLabel="Search songs and artists"
                placeholder="Search songs and artists"
                value={query}
                onChangeText={setQuery}
                placeholderTextColor={theme.muted}
                returnKeyType="search"
                autoCapitalize="none"
                autoCorrect={false}
                style={[type.body, layout.fill, styles.input, { color: theme.text }]}
              />
              {!!query && (
                <Touch label="Clear search" onPress={() => setQuery('')} inner={layout.hit}>
                  <Icon name="clear" side={size.label} color={theme.muted} />
                </Touch>
              )}
            </View>
            <View style={[layout.row, styles.filters, { borderColor: theme.line }]}>
              {filters.map((name) => (
                <Touch
                  key={name}
                  label={name}
                  selected={filter === name}
                  onPress={() => {
                    if (filter !== name) tick()
                    setFilter(name)
                  }}
                  inner={[
                    layout.hit,
                    styles.filter,
                    { borderColor: filter === name ? theme.accent : 'transparent' },
                  ]}
                >
                  <Text
                    style={[type.label, { color: filter === name ? theme.accent : theme.muted }]}
                  >
                    {name}
                  </Text>
                </Touch>
              ))}
            </View>
          </View>
        </>
      }
      renderItem={({ item }) => (
        <TrackRow
          track={item}
          active={item.id === current.id}
          onPlay={() => {
            chooseTrack(item.id, pool)
            router.back()
          }}
          action={() => more(item)}
          actionLabel={'Options for ' + item.title}
          icon="more"
        />
      )}
      ListEmptyComponent={
        term ? (
          <Empty title="No matches" message="Try another song or artist, or change the filter." />
        ) : filter === 'Favorites' ? (
          <Empty title="No favorites yet" message="Tap the heart on a song to save it here." />
        ) : (
          <Empty title="No imports yet" message="Tap + to add music from your device." />
        )
      }
    />
  )
}
const styles = StyleSheet.create({
  tools: { marginHorizontal: space.page, gap: space.s, marginBottom: space.xs },
  search: { borderRadius: size.radius, paddingLeft: space.m, gap: space.s },
  input: { minHeight: size.hit, paddingVertical: space.s },
  filters: { gap: space.page, flexWrap: 'wrap', rowGap: space.xs, borderBottomWidth: space.hair },
  filter: { borderBottomWidth: space.xxs },
})
