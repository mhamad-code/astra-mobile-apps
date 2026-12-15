import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { usePlayer, tick } from '../src/player'
import { Icon, SheetHeading, Touch } from '../src/ui'
import { layout, size, space, type, useTheme } from '../src/theme'

const intervals = [10, 15, 30, 45, 60]
export default function Timer() {
  const { timer, setTimer } = usePlayer()
  const router = useRouter()
  const { bottom } = useSafeAreaInsets()
  const theme = useTheme()
  const until =
    typeof timer === 'number'
      ? new Date(timer).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      : ''
  function apply(value: number | 'end' | null) {
    tick()
    setTimer(value)
    router.back()
  }
  return (
    <ScrollView style={layout.fill} contentContainerStyle={{ paddingBottom: bottom + space.page }}>
      <SheetHeading title="Sleep timer" />
      <View style={{ paddingHorizontal: space.page }}>
        {timer && (
          <View style={[layout.apart, styles.setting, { borderColor: theme.line }]}>
            <Text style={[layout.fill, type.label, { color: theme.accent }]}>
              {timer === 'end' ? 'Stops after this track' : 'Stops at ' + until}
            </Text>
            <Touch label="Cancel timer" inner={layout.hit} onPress={() => apply(null)}>
              <Text
                maxFontSizeMultiplier={size.labelScale}
                style={[type.title, { color: theme.text }]}
              >
                Cancel timer
              </Text>
            </Touch>
          </View>
        )}
        {intervals.map((minutes) => (
          <Touch
            key={minutes}
            label={minutes + ' minutes'}
            inner={styles.option}
            onPress={() => apply(Date.now() + minutes * 60000)}
          >
            <Text style={[type.body, { color: theme.text }]}>{minutes} minutes</Text>
          </Touch>
        ))}
        <Touch
          label="End of track"
          selected={timer === 'end'}
          inner={[styles.option, layout.apart]}
          onPress={() => apply('end')}
        >
          <Text style={[type.body, { color: theme.text }]}>End of track</Text>
          {timer === 'end' && <Icon name="check" color={theme.accent} />}
        </Touch>
      </View>
    </ScrollView>
  )
}
const styles = StyleSheet.create({
  option: { minHeight: size.artwork, justifyContent: 'center', paddingVertical: space.s },
  setting: {
    flexWrap: 'wrap',
    borderBottomWidth: space.hair,
    gap: space.s,
    marginBottom: space.s,
    paddingBottom: space.s,
  },
})
