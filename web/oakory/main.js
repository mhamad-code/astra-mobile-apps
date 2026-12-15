import { openDialog, icon } from '/shared/launch.js'
import { scene, ramp, mountPhone } from '/shared/motion.js'
import { showroom } from '/shared/rooms.js'
import { catalog } from './catalog.js'

const $ = (selector) => document.querySelector(selector)
const rooms = [
  {
    key: 'living',
    label: 'Living room',
    pins: [
      ['harper', 65.5, 44.5],
      ['nova', 63, 68.5],
      ['wren', 89, 59],
    ],
  },
  {
    key: 'dining',
    label: 'Dining room',
    pins: [
      ['cove', 50.5, 65],
      ['arlo', 69, 62],
      ['reed', 81, 43],
    ],
  },
  {
    key: 'bedroom',
    label: 'Bedroom',
    pins: [
      ['ember', 49, 41],
      ['nora', 51.5, 66],
      ['mira', 78, 55],
    ],
  },
]
const selections = {
  living: { label: 'Living room', items: ['wren', 'nova', 'harper', 'aria'] },
  dining: { label: 'Dining', items: ['arlo', 'cove', 'reed', 'faye'] },
  bedroom: { label: 'Bedroom', items: ['mira', 'nora', 'ember', 'luna'] },
  office: { label: 'Office', items: ['ellis', 'vale', 'otto', 'siena'] },
  decor: { label: 'Decor', items: ['faye', 'arc', 'ember'] },
}
const plus = icon('M12 5v14M5 12h14', 22)
const money = (n) => '$' + n.toLocaleString('en-US')
const image = (id) => '/media/catalog/' + id + '.jpg'
const productSheet = $('#product')
function showPiece(id) {
  const item = catalog[id]
  $('.photo').src = image(id)
  $('.photo').alt = item.name + ' in ' + item.finish.toLowerCase()
  $('#product-name').textContent = item.name
  $('.price').textContent = money(item.price)
  $('.description').textContent = item.description
  for (const key of ['size', 'material', 'finish']) $('#' + key).textContent = item[key]
  openDialog(productSheet)
}

function makeButton(className, label, action) {
  const button = document.createElement('button')
  button.type = 'button'
  button.className = className
  button.setAttribute('aria-label', label)
  button.addEventListener('click', action)
  return button
}
function productButton(id, className) {
  const { name, price } = catalog[id]
  const button = makeButton(className, 'View ' + name + ', ' + money(price), () => showPiece(id))
  button.setAttribute('aria-haspopup', 'dialog')
  return button
}
function filterBy(key) {
  const tiles = selections[key].items.map((id) => {
    const { name, price } = catalog[id]
    const tile = document.createElement('li')
    const button = productButton(id, 'piece')
    button.innerHTML =
      '<span class="portrait"><img src="' +
      image(id) +
      '" alt="" width="414" height="414" loading="lazy"><span>' +
      plus +
      '</span></span>' +
      '<span class="caption"><strong>' +
      name +
      '</strong><span>' +
      money(price) +
      '</span></span>'
    tile.append(button)
    return tile
  })
  $('.products').replaceChildren(...tiles)
  for (const button of document.querySelectorAll('.filter')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === key))
  }
}
for (const [key, selection] of Object.entries(selections)) {
  const button = makeButton('filter', selection.label, () => filterBy(key))
  button.dataset.category = key
  button.textContent = selection.label
  $('.filters').append(button)
}

let index = 0
function setRoom(i) {
  index = (i + rooms.length) % rooms.length
  const room = rooms[index]
  $('.hero').dataset.room = room.key
  $('.room-name').textContent = room.label
  document.querySelectorAll('.slide').forEach((b, n) => b.setAttribute('aria-pressed', String(index === n)))
  filterBy(room.key)
}

for (const [i, room] of rooms.entries()) {
  const view = $('[data-view="' + room.key + '"]')
  $('.pagination').append(makeButton('slide', 'Show ' + room.label.toLowerCase(), () => changeRoom(i)))
  for (const [id, x, y] of room.pins) {
    const { name, price } = catalog[id]
    const b = productButton(id, 'pin')
    b.style.left = x + '%'
    b.style.top = y + '%'
    b.innerHTML =
      '<span class="pin-mark">' +
      plus +
      '</span><span class="tooltip" aria-hidden="true">' +
      name +
      '<strong>' +
      money(price) +
      '</strong></span>'
    view.append(b)
  }
}
const changeRoom = showroom($('.rooms'), setRoom)
$('#prev').onclick = () => changeRoom(index - 1)
$('#next').onclick = () => changeRoom(index + 1)
$('.hero').addEventListener('keydown', (event) => {
  if (!event.target.closest('.tools')) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    changeRoom(index + (event.key === 'ArrowLeft' ? -1 : 1))
    if (event.target.matches('.slide')) $('.slide[aria-pressed="true"]').focus()
  }
})

// Camera moves toward the furniture as the collection comes into view.
// Keep the crop proportional on the narrow portrait layout.
const roomScene = $('.hero')
const narrow = matchMedia('(max-width:780px)')
scene(
  $('.hero'),
  ({ top, height, still, arrival, x, y }) => {
    const dive = still ? 0 : ramp(0, 0.69, -top / height)
    const tracking = narrow.matches || still ? 0 : 1
    const zoom = 1 + tracking * 0.019 + arrival * 0.105 + dive * (narrow.matches ? 0.084 : 0.17)
    roomScene.style.setProperty(
      '--camera',
      'translate3d(' + -x * 0.42 * tracking + '%,' + -y * 0.78 * tracking + '%,0) scale(' + zoom + ')',
    )
  },
  { pointer: true, intro: 800 },
)

// The catalog screen opens out from behind the shop home screen.
const home = mountPhone($('.homePhone'))
const collection = mountPhone($('.roomPhone'))
scene(
  $('.spread'),
  ({ still, top, height, x, y }) => {
    const fold = still
      ? 0
      : 1 - ramp(0.19, 1, (innerHeight - top) / Math.min(innerHeight * 0.87, height * 0.98))
    const tilt = still ? 0 : 3
    home({
      yaw: fold * 34 + tilt + x * 5,
      pitch: fold * 10 - y * 3,
      roll: fold * 10,
      across: fold * 39,
      up: fold * 5,
      light: fold * 100 - 45 + x * 16,
    })
    collection({
      yaw: -fold * 44 - tilt + x * 5,
      pitch: fold * 7 - y * 3,
      roll: -fold * 14,
      across: -fold * 55,
      up: fold * 7,
      light: fold * 89 - 21 + x * 14,
    })
  },
  { pointer: true },
)
