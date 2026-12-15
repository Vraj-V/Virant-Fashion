// Resolves every file in src/assets/img and src/assets/icons by file name.
// Run `npm run assets` once to download the images exported from Figma.
const files = import.meta.glob('./{img,icons}/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop(), url]),
)

export function asset(name) {
  if (!byName[name] && import.meta.env.DEV) {
    console.warn(`[assets] Missing "${name}" - run "npm run assets".`)
  }
  return byName[name]
}
