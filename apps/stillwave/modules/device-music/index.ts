import { requireOptionalNativeModule } from 'expo'
import { PermissionsAndroid, Platform } from 'react-native'
import type { Track } from '../../src/model'

type Art = { art: string; color: string }
const native = requireOptionalNativeModule<{
  scan(): Promise<Omit<Track, 'cover'>[]>
  art(uri: string): Promise<Art | null>
}>('DeviceMusic')

export async function scanDevice(): Promise<Track[] | null> {
  if (Platform.OS !== 'android' || !native) return null
  const permission =
    Number(Platform.Version) >= 33
      ? 'android.permission.READ_MEDIA_AUDIO'
      : 'android.permission.READ_EXTERNAL_STORAGE'
  if ((await PermissionsAndroid.request(permission as any)) !== 'granted') return null
  const songs = await native.scan()
  return songs.map((s) => ({ ...s, cover: 'still' as const }))
}

const cache = new Map<string, Promise<Art | null>>()
export function readArt(uri: string) {
  if (!cache.has(uri)) cache.set(uri, native ? native.art(uri).catch(() => null) : Promise.resolve(null))
  return cache.get(uri)!
}
