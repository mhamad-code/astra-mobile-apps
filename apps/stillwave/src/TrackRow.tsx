import { StyleSheet, Text, View } from 'react-native'
import { type Track, time } from './model'
import { Cover, Icon, Touch, type IconName } from './ui'
import { layout, size, space, type, useTheme } from './theme'

type Props = {
  track: Track
  onPlay: () => void
  action: () => void
  actionLabel: string
  icon: IconName
  active?: boolean
  disabled?: boolean
}

export function TrackRow({ track, onPlay, icon, action, actionLabel, active, disabled }: Props) {
  const theme = useTheme()
  return (
    <View style={[layout.row, styles.row]}>
      <Touch
        onPress={onPlay}
        style={layout.fill}
        inner={[layout.row, styles.content]}
        selected={active}
        label={'Play ' + track.title + ' by ' + track.artist}
      >
        <Cover track={track} side={size.artwork} />
        <View style={layout.fill}>
          <Text
            numberOfLines={1}
            style={[type.title, { color: active ? theme.accent : theme.text }]}
          >
            {track.title}
          </Text>
          <Text numberOfLines={1} style={[type.label, { color: theme.muted }]}>
            {track.artist}
          </Text>
        </View>
        {active ? (
          <Icon name="speaker" color={theme.accent} side={size.label} />
        ) : (
          <Text style={[type.time, { color: theme.muted }]}>
            {time(Math.round(track.duration))}
          </Text>
        )}
      </Touch>
      <Touch label={actionLabel} onPress={action} disabled={disabled} inner={layout.hit}>
        <Icon name={icon} side={size.icon} color={theme.muted} />
      </Touch>
    </View>
  )
}
const styles = StyleSheet.create({
  row: { paddingLeft: space.page, paddingRight: space.m, gap: space.s },
  content: { paddingVertical: space.m, gap: space.m },
})
