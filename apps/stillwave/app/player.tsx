import { useEffect, useState } from 'react'
import { StyleSheet, Text, View, useWindowDimensions, ScrollView } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { LinearGradient } from 'expo-linear-gradient'
import { Cover, Icon, Surface, Touch } from '../src/ui'
import { usePlayer } from '../src/player'
import { Scene } from '../src/Scene'
import Waveform from '../src/Waveform'
import { layout, ink, white, size, space, water, type } from '../src/theme'
import { time } from '../src/model'

function TopBar() {
  const { timer, current } = usePlayer()
  const router = useRouter()
  const [, refresh] = useState(0)
  useEffect(() => {
    if (typeof timer !== 'number') return
    const interval = setInterval(() => refresh((t) => t + 1), 1000)
    return () => clearInterval(interval)
  }, [timer])
  const remaining =
    typeof timer === 'number'
      ? time(Math.ceil((timer - Date.now()) / 1000))
      : timer === 'end'
        ? 'Track end'
        : ''
  return (
    <View style={layout.apart}>
      <Touch label="Music library" onPress={() => router.push('/library')}>
        <Surface style={layout.circle} light>
          <Icon name="library" color={ink} />
        </Surface>
      </Touch>
      <Text
        accessibilityRole="header"
        maxFontSizeMultiplier={size.labelScale}
        adjustsFontSizeToFit
        numberOfLines={1}
        style={[layout.fill, type.title, styles.heading, current.color && styles.white]}
      >
        Now Playing
      </Text>
      <Touch label={'Sleep timer ' + remaining} onPress={() => router.push('/timer')}>
        <Surface style={layout.circle} light>
          <Icon name={timer ? 'clock' : 'moon'} color={ink} />
        </Surface>
        {timer && (
          <Text maxFontSizeMultiplier={size.labelScale} style={[type.time, styles.timer]}>
            {remaining}
          </Text>
        )}
      </Touch>
    </View>
  )
}

function Controls({ compact }: { compact: boolean }) {
  const { playing, toggle, move, shuffled, shuffle, repeat, loop } = usePlayer()
  const small = compact ? size.smallPlay : size.play
  return (
    <View style={[layout.apart, styles.controls]}>
      <Touch
        label={shuffled ? 'Turn shuffle off' : 'Turn shuffle on'}
        selected={shuffled}
        inner={layout.hit}
        onPress={shuffle}
      >
        <Icon name="shuffle" color={shuffled ? water.tint : water.soft} />
        {shuffled && <View style={styles.active} />}
      </Touch>
      <Touch label="Previous track" inner={layout.hit} onPress={() => move(-1)}>
        <Icon name="back" side={size.skip} />
      </Touch>
      <Touch label={playing ? 'Pause' : 'Play'} onPress={toggle}>
        <LinearGradient
          colors={[white, water.soft]}
          style={[layout.circle, { width: small, height: small }]}
        >
          <View style={!playing && styles.optical}>
            <Icon name={playing ? 'pause' : 'play'} side={size.primary} color={ink} />
          </View>
        </LinearGradient>
      </Touch>
      <Touch label="Next track" inner={layout.hit} onPress={() => move(1)}>
        <Icon name="forward" side={size.skip} />
      </Touch>
      <Touch
        label={'Repeat ' + repeat + '. Change repeat mode'}
        selected={repeat !== 'off'}
        inner={layout.hit}
        onPress={loop}
      >
        <Icon
          name={repeat === 'one' ? 'once' : 'repeat'}
          color={repeat === 'off' ? water.soft : water.tint}
        />
        {repeat !== 'off' && <View style={styles.active} />}
      </Touch>
    </View>
  )
}

function QueuePreview() {
  const { next, current, repeat } = usePlayer()
  const router = useRouter()
  const track = next[0]
  const description = track ? track.title + ' · ' + track.artist : 'End of queue'
  return (
    <Touch label={'Open queue. ' + description} onPress={() => router.push('/queue')}>
      <Surface style={[layout.row, styles.preview]}>
        {track ? <Cover track={track} /> : <Icon name="queue" side={size.skip} />}
        <View style={layout.fill}>
          <Text
            numberOfLines={1}
            maxFontSizeMultiplier={size.labelScale}
            style={[type.caption, styles.soft]}
          >
            {track ? (repeat === 'one' ? 'On repeat' : 'Up next') : current.title}
          </Text>
          <Text
            maxFontSizeMultiplier={size.titleScale}
            style={[type.title, styles.white]}
            numberOfLines={1}
          >
            {description}
          </Text>
        </View>
        <Icon name={track ? 'queue' : 'more'} side={size.action} />
      </Surface>
    </Touch>
  )
}

export default function Player() {
  const { width, height, fontScale } = useWindowDimensions()
  const { current, likes, favorite } = usePlayer()
  const insets = useSafeAreaInsets()
  const loved = likes.includes(current.id)
  const compact =
    height < size.short || width < size.narrow || fontScale > 1.2 || current.title.length > 16
  const tiny = height < size.tiny || fontScale > 1.5
  const gutter = width < size.narrow ? space.xl : space.roomy
  const spacing = compact ? space.m : space.page
  const content = (
    <View style={[styles.deck, { gap: tiny ? space.s : spacing }]}>
      <View style={[layout.row, styles.metadata]}>
        <View style={layout.fill}>
          <Text
            style={[compact ? type.headline : type.display, styles.white]}
            numberOfLines={2}
            maxFontSizeMultiplier={size.titleScale}
            adjustsFontSizeToFit
            minimumFontScale={0.68}
            accessibilityRole="header"
          >
            {current.title}
          </Text>
          <Text
            maxFontSizeMultiplier={size.titleScale}
            style={[type.artist, styles.soft]}
            numberOfLines={1}
          >
            {current.artist}
          </Text>
        </View>
        <Touch
          label={loved ? 'Remove from favorites' : 'Add to favorites'}
          selected={loved}
          onPress={() => favorite(current.id)}
        >
          <Surface style={layout.circle}>
            <Icon name={loved ? 'loved' : 'heart'} side={size.action} />
          </Surface>
        </Touch>
      </View>
      <Waveform key={current.id} />
      <Controls compact={compact} />
      <View style={{ marginTop: compact ? space.s : space.m }}>
        <QueuePreview />
      </View>
    </View>
  )
  return (
    <View style={styles.root}>
      <Scene />
      <StatusBar style={current.color ? 'light' : 'dark'} />
      <View
        pointerEvents="box-none"
        style={[
          styles.body,
          {
            paddingTop: insets.top + space.s,
            paddingBottom: Math.max(insets.bottom, space.m) + (compact ? space.xs : space.m),
            paddingHorizontal: gutter,
          },
        ]}
      >
        <TopBar />
        {tiny ? (
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
            {content}
          </ScrollView>
        ) : (
          content
        )}
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: water.horizon },
  body: {
    flex: 1,
    width: '100%',
    maxWidth: size.max,
    alignSelf: 'center',
    justifyContent: 'space-between',
  },
  heading: { paddingHorizontal: space.m, color: ink, textAlign: 'center' },
  timer: {
    position: 'absolute',
    top: size.hit + space.xs,
    alignSelf: 'center',
    width: size.play,
    textAlign: 'center',
    color: ink,
  },
  scroll: { flexGrow: 1, justifyContent: 'flex-end', paddingTop: space.section },
  deck: { width: '100%' },
  metadata: { gap: space.m },
  white: { color: white },
  soft: { color: water.soft },
  controls: { marginHorizontal: -space.s },
  optical: { paddingLeft: space.xs },
  active: {
    position: 'absolute',
    bottom: 0,
    width: size.mark,
    height: size.mark,
    borderRadius: size.mark,
    backgroundColor: water.tint,
  },
  preview: {
    borderRadius: space.page,
    gap: space.m,
    padding: space.m,
    paddingRight: space.xl,
    overflow: 'hidden',
  },
})
