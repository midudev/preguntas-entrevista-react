// Generate the two fonts every page preloads. Run `bun run fonts` after
// updating Geist or adding a common character. Anything outside this subset
// still renders: global.css falls back to the complete Fontsource files.
import fs from 'fs-extra'
import subsetFont from 'subset-font'

const ascii = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i))
const spanish = 'áéíóúüñÁÉÍÓÚÜÑ¿¡ªº«»'
const typography = '\u00a0´·–—‘’“”•…€↑↓'
const characters = [...ascii, ...spanish, ...typography]

const fonts = {
  'geist-core':
    '@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  'geist-mono-core':
    '@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2',
}

for (const [name, source] of Object.entries(fonts)) {
  const original = await fs.readFile(`./node_modules/${source}`)
  const subset = await subsetFont(original, characters.join(''), {
    targetFormat: 'woff2',
    // The design only uses weights between regular and bold.
    variationAxes: { wght: { min: 400, max: 700 } },
    // Drop stylistic sets, but keep kerning, ligatures and tabular numbers.
    keepFeatures: [
      'calt',
      'ccmp',
      'kern',
      'liga',
      'locl',
      'mark',
      'mkmk',
      'rlig',
      'rvrn',
      'tnum',
    ],
  })
  await fs.outputFile(`./src/assets/fonts/${name}.woff2`, subset)
  console.log(`${name}: ${original.length} → ${subset.length} bytes`)
}

const codes = characters.map(c => c.codePointAt(0)).sort((a, b) => a - b)
const ranges = []
for (const code of codes) {
  const last = ranges.at(-1)
  if (last && last[1] === code - 1) last[1] = code
  else ranges.push([code, code])
}
const hex = code => code.toString(16).toUpperCase().padStart(4, '0')
console.log(
  'unicode-range:',
  ranges
    .map(([a, b]) => 'U+' + hex(a) + (a === b ? '' : '-' + hex(b)))
    .join(', ')
)
