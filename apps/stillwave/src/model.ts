export type Track = {
  id: string
  title: string
  artist: string
  duration: number
  cover: 'still' | 'bloom' | 'drift' | 'moon'
  waveform?: number[]
  file?: string
  uri?: string
  art?: string
  color?: string
}

export type Repeat = 'off' | 'all' | 'one'
export type Session = {
  imported: Track[]
  device?: Track[]
  order: string[]
  id: string
  likes: string[]
  shuffled: boolean
  repeat: Repeat
}

export function time(seconds: number) {
  'worklet'
  const s = Math.max(0, Math.floor(seconds || 0))
  return Math.floor(s / 60) + ':' + (s % 60 < 10 ? '0' : '') + (s % 60)
}

export function fileInfo(filename: string) {
  const name = filename
    .replace(/\.[^.]+$/, '')
    .replace(/_/g, ' ')
    .trim()
  const [artist, ...title] = name.split(/\s+[-–—]\s+/)
  return title.length && artist
    ? { artist, title: title.join(' – ') }
    : { artist: 'On this device', title: name || filename }
}

export function mixed(ids: string[], first: string, random = Math.random) {
  const rest = ids.filter((id) => id !== first)
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const current = rest[i]
    rest[i] = rest[j]
    rest[j] = current
  }
  return [first, ...rest]
}

export function playAfter(order: string[], current: string, after: string) {
  if (current === after) return order
  const copy = order.filter((item) => item !== after)
  copy.splice(copy.indexOf(current) + 1, 0, after)
  return copy
}

export function upcoming(session: Session) {
  const { repeat, order, id } = session
  const now = order.indexOf(id)
  if (repeat === 'one') return [id]
  const next = order.slice(now + 1)
  return repeat === 'all' ? next.concat(order.slice(0, now + 1)) : next
}

export function removeTrack(state: Session, id: string, fallback: string): Session {
  const index = state.order.indexOf(id)
  const order = state.order.filter((item) => item !== id)
  if (!order.length) order.push(fallback)
  return {
    ...state,
    order,
    id: state.id === id ? order[index] || order[0] : state.id,
    imported: state.imported.filter((t) => t.id !== id),
    likes: state.likes.filter((item) => item !== id),
  }
}
