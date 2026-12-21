// Only public, individually reviewed documents belong in this list.
import { mkdir, copyFile } from 'node:fs/promises'
const files = [
  'cognitive-biases.txt', 'competition.txt', 'competition-short.txt',
  'strategy.html', 'institutions.html', 'future-society-v2.html', 'ai-native-economy.html',
  'library/creativity.txt', 'library/long-tail.html', 'library/pioneer.html',
  'library/competitive-pressure.md', 'library/digital-intelligence.pdf'
]
const dest = new URL('../docs/public/guide-texts/', import.meta.url)
await mkdir(dest, { recursive: true })
for (const name of files) {
  const file = name.split('/').pop()
  await copyFile(new URL('../articles/' + name, import.meta.url), new URL(file, dest))
}
