// Downloads every image/icon exported from the Figma file into src/assets.
// Usage: npm run assets
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const manifest = JSON.parse(await readFile(join(root, 'scripts/assets.manifest.json'), 'utf8'))

const entries = Object.entries(manifest).filter(([key]) => !key.startsWith('_'))
let ok = 0
const failed = []

for (const [file, url] of entries) {
  const target = join(root, 'src/assets', file)
  try {
    const existing = await stat(target).catch(() => null)
    if (existing && existing.size > 0) {
      ok++
      continue
    }
    const res = await fetch(url, { redirect: 'follow' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buffer = Buffer.from(await res.arrayBuffer())
    if (buffer.length === 0) throw new Error('empty response')
    await mkdir(dirname(target), { recursive: true })
    await writeFile(target, buffer)
    ok++
    console.log(`downloaded  ${file}`)
  } catch (error) {
    failed.push(file)
    console.error(`FAILED      ${file}  (${error.message})`)
  }
}

console.log(`\n${ok}/${entries.length} assets in place.`)
if (failed.length) {
  console.error('The Figma URLs expire after 7 days. Re-export the failed files from Figma, or regenerate the manifest.')
  process.exit(1)
}
