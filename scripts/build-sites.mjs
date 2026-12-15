import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { basename, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const web = join(root, 'web')
const builds = join(root, 'build')
const demos = ['mallow', 'oakory']
const products = [...demos, 'stillwave']
const requested = process.argv.slice(2)
const selected = requested.length ? requested : products
if (!selected.every((app) => products.includes(app))) {
  throw Error('Choose mallow, oakory, stillwave or leave the name out to build all three.')
}

const headers = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
`
const copy = (src, dest) =>
  cpSync(src, dest, {
    recursive: true,
    filter: (path) => !basename(path).startsWith('.') &&
      !path.endsWith('.webp.json') && !path.endsWith('.map') &&
      !['metadata.json', 'node_modules'].includes(basename(path)),
  })

for (const name of selected) {
  const dir = resolve(builds, name)
  const site = join(web, name)
  console.log('Building ' + name)
  if (demos.includes(name)) {
    const project = join(root, 'apps', name)
    const expo = join(project, 'node_modules', 'expo', 'bin', 'cli')
    if (!existsSync(expo)) throw Error('Run npm ci in apps/' + name + ' first.')
    execFileSync(process.execPath, [
      expo, 'export', '--platform', 'web', '--output-dir', join(site, 'app'),
    ], {
      cwd: project,
      stdio: 'inherit',
      env: { ...process.env, CI: '1', EMBEDDED_DEMO: '1', EXPO_NO_TELEMETRY: '1' },
    })
  }
  rmSync(dir, { recursive: true, force: true })
  mkdirSync(dir, { recursive: true })
  if (demos.includes(name)) {
    copy(site, dir)
    copy(join(web, 'shared'), join(dir, 'shared'))
    copy(join(web, 'EXPO-LICENSE.txt'), join(dir, 'EXPO-LICENSE.txt'))
    // Serve the Expo entry point on refresh without rewriting JS, media or font requests.
    const screens = readdirSync(join(root, 'apps', name, 'src', 'app'), { recursive: true })
      .map((file) => basename(file))
      .filter((file) => /^[a-z][a-z-]*\.tsx$/.test(file) && file !== 'index.tsx')
      .map((file) => '/app/' + basename(file, '.tsx') + ' /app/ 200')
    writeFileSync(join(dir, '_redirects'), screens.sort().join('\n') + '\n')
  } else {
    copy(join(site, 'dist'), dir)
  }
  writeFileSync(join(dir, '_headers'), headers)
}
