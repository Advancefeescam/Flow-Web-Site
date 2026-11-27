// Pinned upstream assets; verify the original Git blob hash before writing.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { createHash } from 'node:crypto'
const upstream = 'https://raw.githubusercontent.com/Flow-Tube/Flow-Website/56ee4813d708a2e8b2c01a4711c51de6196cb67f/'
const assets = [
  {
    "path": "public/fonts/instrument-sans-latin-ext.woff2",
    "sha": "138162d4e237ceb4b10c4f7a9607957a6a1a97b0"
  },
  {
    "path": "public/fonts/instrument-sans-latin.woff2",
    "sha": "665fa65c8c97c5c99581eaf6a0ab8d1b45e6060e"
  },
  {
    "path": "public/fonts/instrument-serif-italic-latin-ext.woff2",
    "sha": "dd21ed1685aaefd7726a4a90c0e787860cfa6a3d"
  },
  {
    "path": "public/fonts/instrument-serif-italic-latin.woff2",
    "sha": "ce3c417c8d0e9f012bb697d25a0874d148ea89e6"
  },
  {
    "path": "public/fonts/inter-latin-ext.woff2",
    "sha": "57da6f8d46e2e42d0fd7d8b1d69d39b3b5fda6d4"
  },
  {
    "path": "public/fonts/inter-latin.woff2",
    "sha": "91dc3e8529921cabc74fb1dacf5253260b9c8cca"
  },
  {
    "path": "public/fonts/jetbrains-mono-latin-ext.woff2",
    "sha": "87940cd8ee5b288e0bc443fc2de05652f819d77e"
  },
  {
    "path": "public/fonts/jetbrains-mono-latin.woff2",
    "sha": "a43f1c3be63484024f6e4af7e4bd0bd912fc7bb8"
  },
  {
    "path": "public/screenshots/desktop/ControlCenter.webp",
    "sha": "6ec24b75ef252983357dc599a6c9dea5bff4d8bb"
  },
  {
    "path": "public/screenshots/desktop/Home.webp",
    "sha": "0a94b96ee8bdc275e482340254ebc8fffaf6806a"
  },
  {
    "path": "public/screenshots/desktop/Music.webp",
    "sha": "daf029f1c85e379a98b8b60a5635d1d43686eef8"
  },
  {
    "path": "public/screenshots/desktop/Watch.webp",
    "sha": "27b4ed19728ee205592935f015583d93d7f9cec0"
  }
]
function hash(bytes) { return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex') }
await Promise.all(assets.map(async ({path,sha}) => {
  try { if (hash(await readFile(path)) === sha) return } catch {}
  const response = await fetch(upstream+path)
  if (!response.ok) throw new Error('Cannot fetch '+path+': '+response.status)
  const bytes = Buffer.from(await response.arrayBuffer())
  if (hash(bytes) !== sha) throw new Error('Upstream asset hash mismatch: '+path)
  await mkdir(dirname(path),{recursive:true})
  await writeFile(path,bytes)
}))
