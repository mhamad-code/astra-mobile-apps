import { createAudioPlayer } from 'expo-audio'
import { File, Paths } from 'expo-file-system'
import type { DocumentPickerAsset } from 'expo-document-picker'
import Storage from 'expo-sqlite/kv-store'
import { fileInfo, type Track, type Session } from './model'
import recordings from './recordings.json'

export const artwork = {
  still: require('../assets/art/still.png'),
  bloom: require('../assets/art/bloom.png'),
  drift: require('../assets/art/drift.png'),
  moon: require('../assets/art/moon.png'),
}
const music = {
  still: require('../assets/audio/still.m4a'),
  bloom: require('../assets/audio/bloom.m4a'),
  drift: require('../assets/audio/drift.m4a'),
  moon: require('../assets/audio/moon.m4a'),
}
const keys = Object.keys(recordings) as Track['cover'][]
export const originals: Track[] = keys.map((key) => ({
  id: key,
  cover: key,
  artist: 'Stillwave',
  ...recordings[key],
}))

export function coverOf(track: Track) {
  return track.art ? { uri: track.art } : artwork[track.cover]
}

export function source(track: Track) {
  if (track.uri) return track.uri
  return track.file ? new File(Paths.document, track.file).uri : music[track.cover]
}

const stateKey = 'stillwave.v1'
export function readSession(): Session {
  const defaults: Session = {
    id: keys[0],
    order: [...keys],
    likes: [],
    imported: [],
    shuffled: false,
    repeat: 'off',
  }
  try {
    const stored = Storage.getItemSync(stateKey)
    if (!stored) return defaults
    const state: Session = JSON.parse(stored)
    // The iOS sandbox root can change after an update. Persist only file names.
    const imported = state.imported.filter((t) => t.file && new File(Paths.document, t.file).exists)
    const library = new Set([...keys, ...imported.map((t) => t.id), ...(state.device ?? []).map((t) => t.id)])
    const order = state.order.filter((key) => library.has(key))
    if (!order.length) order.push(...keys)
    return {
      ...state,
      imported,
      order,
      likes: state.likes.filter((key) => library.has(key)),
      id: order.includes(state.id) ? state.id : order[0],
    }
  } catch {
    return defaults
  }
}
export function saveSession(value: Session) {
  return Storage.setItemAsync(stateKey, JSON.stringify(value))
}

async function readDuration(uri: string) {
  const probe = createAudioPlayer(uri)
  try {
    return await new Promise<number>((resolve, reject) => {
      const timeout = setTimeout(() => reject(Error('No audio stream')), 8000)
      const check = () => {
        const { duration, error } = probe.currentStatus
        if (error) {
          clearTimeout(timeout)
          reject(Error(error))
        }
        if (Number.isFinite(duration) && duration > 0) {
          clearTimeout(timeout)
          resolve(Math.round(duration * 1000) / 1000)
        }
      }
      probe.addListener('playbackStatusUpdate', check)
      check()
    })
  } finally {
    probe.remove()
  }
}

export async function importTrack(asset: DocumentPickerAsset, index: number): Promise<Track> {
  const audio = new File(asset.uri)
  const id = 'track-' + Date.now() + '-' + index
  const extension = asset.name.match(/\.[a-zA-Z0-9]{1,8}$/)?.[0] ?? '.audio'
  const file = id + extension
  const copy = new File(Paths.document, file)
  try {
    await audio.copy(copy)
    const duration = await readDuration(copy.uri)
    return { ...fileInfo(asset.name), id, duration, file, cover: keys[(index + 2) % keys.length] }
  } catch (error) {
    if (copy.exists) copy.delete()
    throw error
  }
}
