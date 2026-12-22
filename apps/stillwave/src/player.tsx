import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { Alert, AppState } from 'react-native'
import { setAudioModeAsync, useAudioPlayer, type AudioPlayer } from 'expo-audio'
import * as Haptics from 'expo-haptics'
import { File, Paths } from 'expo-file-system'
import { Asset } from 'expo-asset'
import { readArt } from '../modules/device-music'
import { artwork, originals, readSession, saveSession, source } from './catalog'
import { mixed, upcoming, playAfter, removeTrack, type Track, type Repeat } from './model'

type Timer = null | 'end' | number
export function tick() {
  void Haptics.selectionAsync().catch(() => {})
}
export function commit() {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {})
}

function nowPlaying(player: AudioPlayer, track: Track) {
  const image = track.art ? { localUri: track.art, uri: track.art } : Asset.fromModule(artwork[track.cover])
  // Packaged Android drawables have resource names rather than URL schemes.
  const url = image.localUri ?? image.uri
  const details = { title: track.title, artist: track.artist }
  const metadata = /^(file|https?):/.test(url) ? { ...details, artworkUrl: url } : details
  try {
    player.setActiveForLockScreen(true, metadata)
  } catch {
    // A missing system media service should never prevent local playback.
    console.warn('Lock screen controls unavailable')
  }
}

function useTransport() {
  const [session, change] = useState(readSession)
  const [timer, setTimer] = useState<Timer>(null)
  const [playing, setPlaying] = useState(false)
  const playOnLoad = useRef(false)
  const saveError = useRef(false)
  const { id, order, likes, imported, shuffled, repeat } = session
  const device = useMemo(() => session.device ?? [], [session.device])
  const tracks = useMemo(() => [...originals, ...imported, ...device], [imported, device])
  const items = useMemo(() => new Map(tracks.map((t) => [t.id, t])), [tracks])
  const current = items.get(id)!
  const next = upcoming(session).map((key) => items.get(key)!)
  const player = useAudioPlayer(source(current), { updateInterval: 200 })

  useEffect(() => {
    const { uri, id: key, art } = current
    if (!uri || art) return
    void readArt(uri).then((found) => {
      if (found)
        change((s) => ({ ...s, device: s.device?.map((t) => (t.id === key ? { ...t, ...found } : t)) }))
    })
  }, [current.id, current.art])
  function setDevice(songs: Track[]) {
    change((s) => {
      const old = new Map((s.device ?? []).map((t) => [t.id, t]))
      const list = songs.map((t) => ({ ...t, art: old.get(t.id)?.art, color: old.get(t.id)?.color }))
      const keep = new Set([...originals, ...s.imported, ...list].map((t) => t.id))
      const order = s.order.filter((key) => keep.has(key))
      if (!order.length) order.push(originals[0].id)
      return { ...s, device: list, order, id: keep.has(s.id) ? s.id : order[0] }
    })
  }
  useEffect(() => {
    void setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: true,
      interruptionMode: 'doNotMix',
    }).catch(() => {
      Alert.alert('Background audio unavailable', 'Keep Stillwave open to continue listening.')
    })
  }, [])
  useEffect(() => {
    saveSession(session).catch(() => {
      if (!saveError.current)
        Alert.alert('Couldn’t save changes', 'Check the free space on this device.')
      saveError.current = true
    })
  }, [session])

  function play() {
    nowPlaying(player, current)
    if (player.duration > 0 && player.currentTime >= player.duration - 0.08) {
      void player.seekTo(0).then(() => player.play())
    } else {
      player.play()
    }
  }
  function toggle() {
    if (player.playing) player.pause()
    else play()
  }

  function select(key: string, queue?: string[], start = true) {
    if (key === id) {
      if (start) void player.seekTo(0, 0, 0).then(play)
    } else {
      player.pause()
      playOnLoad.current = start
      setPlaying(start)
    }
    change((s) => ({ ...s, id: key, order: queue ?? s.order }))
  }

  function chooseTrack(key: string, pool: Track[]) {
    const ids = pool.map((t) => t.id)
    select(key, shuffled ? mixed(ids, key) : ids)
  }
  function move(delta: number) {
    const index = (order.indexOf(id) + delta + order.length) % order.length
    if (order[index] === id) {
      void player.seekTo(0)
      return
    }
    select(order[index], order, player.playing || playing)
  }

  useEffect(() => {
    if (playOnLoad.current) {
      playOnLoad.current = false
      play()
    }
    // The player is replaced when its native audio source changes.
  }, [player])

  useEffect(() => {
    let finished = false
    let failed = false
    const listener = player.addListener('playbackStatusUpdate', (status) => {
      setPlaying(status.playing)
      if (status.error && !failed) {
        failed = true
        Alert.alert(
          'Can’t play “' + current.title + '”',
          'Try a different track or import a fresh copy.',
        )
      }
      if (status.playing) finished = false
      if (status.didJustFinish && !finished) {
        finished = true
        if (timer === 'end' || (typeof timer === 'number' && timer <= Date.now())) {
          setTimer(null)
        } else if (next[0]) {
          select(next[0].id)
          return
        }
        player.pause()
        void player.seekTo(0)
      }
    })
    return () => listener.remove()
  }, [session, player, timer])

  useEffect(() => {
    if (typeof timer !== 'number') return
    const stop = () => {
      if (Date.now() >= timer) {
        player.pause()
        setTimer(null)
      }
    }
    const timeout = setTimeout(stop, Math.max(0, timer - Date.now()) + 30)
    const resume = AppState.addEventListener('change', (state) => {
      if (state === 'active') stop()
    })
    return () => {
      clearTimeout(timeout)
      resume.remove()
    }
  }, [timer, player])

  function favorite(key: string) {
    tick()
    change((s) => ({
      ...s,
      likes: s.likes.includes(key) ? s.likes.filter((i) => i !== key) : [...s.likes, key],
    }))
  }
  function shuffle() {
    tick()
    const ids = new Set(order)
    const original = tracks.map((t) => t.id).filter((id) => ids.has(id))
    change((s) => ({ ...s, shuffled: !shuffled, order: shuffled ? original : mixed(order, id) }))
  }
  function loop() {
    tick()
    const step: Record<Repeat, Repeat> = { off: 'all', all: 'one', one: 'off' }
    change((s) => ({ ...s, repeat: step[s.repeat] }))
  }
  function prioritize(key: string) {
    commit()
    change((s) => ({
      ...s,
      order: playAfter(s.order, s.id, key),
      repeat: s.repeat === 'one' ? 'off' : s.repeat,
    }))
  }
  function unqueue(key: string) {
    if (key !== id) change((s) => ({ ...s, order: s.order.filter((i) => i !== key) }))
  }
  function append(batch: Track[]) {
    change((s) => ({
      ...s,
      imported: [...s.imported, ...batch],
      order: [...s.order, ...batch.map((t) => t.id)],
    }))
  }
  function forget(track: Track) {
    if (!track.file) return
    try {
      const copy = new File(Paths.document, track.file)
      if (copy.exists) copy.delete()
      if (track.id === id) {
        player.pause()
        playOnLoad.current = false
        setPlaying(false)
      }
      change((s) => removeTrack(s, track.id, originals[0].id))
    } catch {
      Alert.alert('Couldn’t remove this track', 'Please try again.')
    }
  }
  return {
    player,
    current,
    device,
    setDevice,
    tracks,
    next,
    likes,
    shuffled,
    repeat,
    timer,
    playing,
    setTimer,
    toggle,
    move,
    chooseTrack,
    select,
    shuffle,
    loop,
    favorite,
    prioritize,
    unqueue,
    append,
    forget,
  }
}

const Context = createContext<ReturnType<typeof useTransport> | null>(null)
export function PlayerProvider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useTransport()}>{children}</Context.Provider>
}
export function usePlayer() {
  const value = useContext(Context)
  if (!value) throw Error('The player must be inside PlayerProvider')
  return value
}
