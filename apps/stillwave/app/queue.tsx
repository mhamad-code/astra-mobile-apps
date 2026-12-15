import { FlatList, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { usePlayer } from '../src/player'
import { Cover, Empty, Icon, SheetHeading, Touch } from '../src/ui'
import { TrackRow } from '../src/TrackRow'
import { layout, size, space, type, useTheme } from '../src/theme'

export default function Queue() {
  const { next, current, unqueue, select, playing, toggle, repeat, loop } = usePlayer()
  const router = useRouter()
  const theme = useTheme()
  const { bottom } = useSafeAreaInsets()
  return (
    <FlatList
      style={layout.fill}
      contentContainerStyle={{ paddingBottom: bottom + space.page }}
      data={next.filter((item) => item.id !== current.id)}
      keyExtractor={(item) => item.id}
      ListHeaderComponent={
        <>
          <SheetHeading title="Queue" />
          <View style={styles.section}>
            <View style={[layout.row, styles.now, { borderColor: theme.line }]}>
              <Cover track={current} side={size.artwork} />
              <View style={layout.fill}>
                <Text style={[type.title, { color: theme.text }]} numberOfLines={1}>
                  {current.title}
                </Text>
                <Text style={[type.label, { color: theme.muted }]} numberOfLines={1}>
                  {current.artist}
                </Text>
              </View>
              <Touch
                label={playing ? 'Pause' : 'Play'}
                onPress={toggle}
                inner={[layout.circle, { backgroundColor: theme.text }]}
              >
                <Icon name={playing ? 'pause' : 'play'} color={theme.bg} side={size.label} />
              </Touch>
            </View>
            <View style={[layout.apart, styles.line]}>
              <Text style={[layout.fill, type.title, { color: theme.text }]}>
                {repeat === 'one' || (repeat === 'all' && next.length === 1)
                  ? 'On repeat'
                  : 'Up next'}
              </Text>
              <Touch
                label={'Repeat ' + repeat + '. Change repeat mode'}
                selected={repeat !== 'off'}
                onPress={loop}
                inner={layout.hit}
              >
                <Icon
                  name={repeat === 'one' ? 'once' : 'repeat'}
                  color={repeat !== 'off' ? theme.accent : theme.muted}
                />
              </Touch>
            </View>
          </View>
        </>
      }
      renderItem={({ item }) => (
        <TrackRow
          track={item}
          onPlay={() => {
            select(item.id)
            router.back()
          }}
          icon="remove"
          action={() => unqueue(item.id)}
          actionLabel={'Remove ' + item.title + ' from queue'}
        />
      )}
      ListEmptyComponent={
        repeat !== 'off' ? undefined : (
          <Empty title="End of queue" message="Choose Play next from a song’s menu in Library." />
        )
      }
    />
  )
}

const styles = StyleSheet.create({
  section: { paddingHorizontal: space.page },
  now: {
    gap: space.m,
    paddingTop: space.s,
    paddingBottom: space.xl,
    borderBottomWidth: space.hair,
  },
  line: { paddingTop: space.m, marginRight: -space.m },
})
