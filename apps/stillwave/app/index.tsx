import { useCallback, useEffect, useState } from 'react'
import { ActivityIndicator, FlatList, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { scanDevice } from '../modules/device-music'
import { usePlayer } from '../src/player'
import { TrackRow } from '../src/TrackRow'
import { Empty, Touch } from '../src/ui'
import { layout, space, type, useTheme } from '../src/theme'

export default function Songs() {
  const { device, setDevice, current, likes, favorite, chooseTrack } = usePlayer()
  const theme = useTheme()
  const router = useRouter()
  const { top, bottom } = useSafeAreaInsets()
  const [busy, setBusy] = useState(true)

  const load = useCallback(async () => {
    setBusy(true)
    try {
      const songs = await scanDevice()
      if (songs) setDevice(songs)
    } finally {
      setBusy(false)
    }
  }, [])
  useEffect(() => {
    void load()
  }, [load])

  const pill = (label: string, onPress: () => void) => (
    <Touch label={label} onPress={onPress} inner={[layout.hit, { paddingHorizontal: space.m }]}>
      <Text style={[type.label, { color: theme.accent }]}>{label}</Text>
    </Touch>
  )
  return (
    <View style={[layout.fill, { backgroundColor: theme.bg, paddingTop: top }]}>
      <StatusBar style="auto" />
      <View style={[layout.apart, { paddingHorizontal: space.page, paddingVertical: space.l }]}>
        <Text style={[type.headline, { color: theme.text }]}>Songs</Text>
        <View style={layout.row}>
          {pill('Refresh', load)}
          {pill('Player', () => router.push('/player'))}
        </View>
      </View>
      <FlatList
        data={device}
        keyExtractor={(t) => t.id}
        contentContainerStyle={{ paddingBottom: bottom + space.page }}
        renderItem={({ item }) => (
          <TrackRow
            track={item}
            active={item.id === current.id}
            onPlay={() => {
              chooseTrack(item.id, device)
              router.push('/player')
            }}
            icon={likes.includes(item.id) ? 'loved' : 'heart'}
            action={() => favorite(item.id)}
            actionLabel={'Favorite ' + item.title}
          />
        )}
        ListEmptyComponent={
          busy ? (
            <ActivityIndicator color={theme.accent} />
          ) : (
            <Empty
              title="No songs found"
              message="Allow access to music, then tap Refresh. If Android no longer asks, enable it in Settings."
            />
          )
        }
      />
    </View>
  )
}
