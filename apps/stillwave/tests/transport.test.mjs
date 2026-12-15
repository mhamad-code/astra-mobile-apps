import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { fileInfo, time, mixed, playAfter, upcoming, removeTrack } from '../src/model.ts'

const session = {
  id: 'b',
  order: ['a', 'b', 'c'],
  repeat: 'off',
  shuffled: false,
  likes: ['b'],
  imported: [{ id: 'b' }],
}

test('the bundled timeline and art match the songs', () => {
  const tracks = JSON.parse(readFileSync('src/recordings.json', 'utf8'))
  assert.equal(Object.keys(tracks).length, 4)
  for (const [key, track] of Object.entries(tracks)) {
    assert.ok(existsSync('assets/art/' + key + '.png'))
    const file = readFileSync('assets/audio/' + key + '.m4a')
    const start = file.indexOf('mvhd')
    const rate = file.readUInt32BE(start + 16)
    assert.equal(Math.round(file.readUInt32BE(start + 20) / rate), track.duration)
    assert.equal(track.waveform.length, 77)
    assert.ok(track.waveform.every((bar) => bar <= 100 && bar > 0))
  }
})
test('elapsed time uses minutes and two-digit seconds', () => {
  assert.deepEqual([0, 3.5, 158, 3601].map(time), ['0:00', '0:03', '2:38', '60:01'])
})
test('reads artist and title from common file names', () => {
  assert.deepEqual(fileInfo('Quartet - By_the_river.mp3'), {
    title: 'By the river',
    artist: 'Quartet',
  })
  assert.equal(fileInfo('Evening.wav').title, 'Evening')
})
test('play next moves existing songs without duplicates and can insert a new song', () => {
  assert.deepEqual(playAfter(session.order, 'b', 'a'), ['b', 'a', 'c'])
  assert.deepEqual(playAfter(session.order, 'b', 'd'), ['a', 'b', 'd', 'c'])
  assert.deepEqual(session.order, ['a', 'b', 'c'])
})
test('shuffle keeps the current track and preserves every song exactly once', () => {
  for (let i = 0; i < 100; i++) {
    const result = mixed(session.order, 'b')
    assert.equal(result[0], 'b')
    assert.deepEqual([...result].sort(), session.order)
  }
})
test('the end of the queue obeys repeat off, one and all', () => {
  assert.deepEqual(upcoming({ ...session, id: 'c' }), [])
  assert.deepEqual(upcoming({ ...session, repeat: 'one' }), ['b'])
  assert.deepEqual(upcoming({ ...session, repeat: 'all' }), ['c', 'a', 'b'])
})
test('removing an imported track cleans favorites and advances to a valid track', () => {
  const state = removeTrack(session, 'b', 'still')
  assert.deepEqual([state.imported, state.likes, state.order, state.id], [[], [], ['a', 'c'], 'c'])
  assert.equal(removeTrack({ ...session, order: ['b'] }, 'b', 'still').id, 'still')
})
