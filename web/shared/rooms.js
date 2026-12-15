import { reduceMotion, clamp } from './motion.js'

// Each full-bleed photograph and its markers share the same hinged plane.
// Position is measured in room widths. No clones or duplicate tab stops.
export function showroom(root, select) {
  const views = Array.from(root.querySelectorAll('.room-view'))
  // Keep the copy wall still while the wings turn. These share the same
  // source files and camera transform as their matching room.
  const backdrops = views.map((view) => {
    const panel = document.createElement('div')
    panel.className = 'backdrop-wall'
    panel.style.backgroundImage = 'url(' + view.querySelector('img').src + ')'
    root.before(panel)
    return panel
  })
  const walls = views.map((view) => {
    const wall = document.createElement('div')
    wall.className = 'wall'
    view.before(wall)
    wall.append(view)
    return wall
  })
  const count = walls.length
  const wrap = (n) => ((n % count) + count) % count
  let position = 0,
    goal = 0,
    frame = 0,
    drag
  function paint(value) {
    position = value
    const from = Math.floor(value)
    const fraction = value - from
    const fold = Math.sin(fraction * Math.PI)
    root.classList.toggle('turning', fold > 0.001)
    root.style.setProperty('--markers', String(clamp(1 - fold * 2.4)))
    walls.forEach((wall, i) => {
      const outgoing = i === wrap(from)
      const incoming = fraction > 0 && i === wrap(from + 1)
      backdrops[i].hidden = wall.hidden = !outgoing && !incoming
      backdrops[i].style.opacity = outgoing ? (i === count - 1 ? 1 - fraction : 1) : i === 0 ? 1 : fraction
      if (wall.hidden) return
      const offset = outgoing ? -fraction : 1 - fraction
      wall.style.transformOrigin = outgoing ? 'right center' : 'left center'
      wall.style.transform =
        fold === 0
          ? 'none'
          : 'translate3d(' +
            100 * offset +
            '%,0,' +
            fold * 27 +
            'cqw) rotateY(' +
            (outgoing ? -1 : 1) * fold * 15 +
            'deg)'
      wall.style.setProperty('--shade-wall', String(fold * (outgoing ? 0.33 : 0.12)))
    })
  }
  function settle(target, duration = 600) {
    cancelAnimationFrame(frame)
    goal = target
    const from = position
    if (reduceMotion.matches || from === goal || document.hidden) {
      paint(goal)
      return
    }
    const start = performance.now()
    function advance(now) {
      const t = clamp((now - start) / duration)
      // Accelerate through the seam and ease onto the destination wall.
      const eased = 1 - Math.pow(1 - t, 3) * (1 + 2.3 * t)
      paint(t === 1 ? goal : from + (goal - from) * eased)
      if (t < 1) frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
  }
  function go(i, swipe = false) {
    drag = null
    root.classList.remove('dragging')
    const index = wrap(i)
    const next = position + wrap(index - position + count / 2) - count / 2
    const dest = Math.round(next)
    select(index)
    views.forEach((view, n) => {
      view.inert = index !== n
    })
    settle(dest, swipe ? Math.min(460, 220 + Math.abs(dest - position) * 300) : 600)
  }
  function end(event, canceled = false) {
    if (!drag || event.pointerId !== drag.id) return
    const state = drag
    drag = null
    root.classList.remove('dragging')
    if (!state.moving) return
    const distance = state.x - event.clientX
    const flick = performance.now() - state.time < 80 && Math.abs(state.speed) > 0.44
    const commit =
      !canceled &&
      (Math.abs(distance) > Math.min(112, root.clientWidth * 0.17) || (flick && Math.abs(distance) > 22))
    go(state.from + (commit ? Math.sign(distance) : 0), true)
  }
  root.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest('button') || position !== goal) return
    drag = {
      x: e.clientX,
      y: e.clientY,
      prev: e.clientX,
      id: e.pointerId,
      from: goal,
      time: performance.now(),
      speed: 0,
    }
    root.setPointerCapture(e.pointerId)
  })
  root.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return
    const dx = drag.x - e.clientX
    if (!drag.moving) {
      if (Math.abs(dx) < 7) return
      if (Math.abs(dx) < Math.abs(e.clientY - drag.y)) {
        drag = null
        return
      }
      drag.moving = true
      root.classList.add('dragging')
    }
    const now = performance.now()
    drag.speed = (drag.prev - e.clientX) / Math.max(1, now - drag.time)
    drag.time = now
    drag.prev = e.clientX
    if (!reduceMotion.matches) {
      const n = Math.min(0.98, Math.abs(dx) / (root.clientWidth * 0.88))
      paint(drag.from + Math.sign(dx) * n)
    }
  })
  root.addEventListener('pointerup', (e) => end(e))
  root.addEventListener('lostpointercapture', (e) => end(e, true))
  root.addEventListener('pointercancel', (e) => end(e, true))
  function reset() {
    drag = null
    root.classList.remove('dragging')
    cancelAnimationFrame(frame)
    paint(goal)
  }
  reduceMotion.addEventListener('change', reset)
  document.addEventListener('visibilitychange', reset)
  go(0)
  return go
}
