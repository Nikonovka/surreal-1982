
import sharp from 'sharp'
import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const folders = [
  'src/assets/images',
  'public/collages',
]

const extensions = ['.png', '.jpg', '.jpeg']

async function getImages(folder) {
  const entries = await readdir(folder)

  let files = []

  for (const entry of entries) {
    const fullPath = path.join(folder, entry)
    const info = await stat(fullPath)

    if (info.isDirectory()) {
      files = files.concat(await getImages(fullPath))
    } else if (extensions.includes(path.extname(entry).toLowerCase())) {
      files.push(fullPath)
    }
  }

  return files
}

async function optimize() {
  for (const folder of folders) {
    const images = await getImages(folder)

    for (const file of images) {
      const output = file.replace(/\.(png|jpe?g)$/i, '.webp')

      await sharp(file)
        .webp({ quality: 88, effort: 6 })
        .toFile(output)

      const originalSize = (await stat(file)).size
      const optimizedSize = (await stat(output)).size

      const reduction = Math.round(
        (1 - optimizedSize / originalSize) * 100
      )

      console.log(
        `${path.basename(file)}: ${Math.round(originalSize / 1024)} KB → ${Math.round(optimizedSize / 1024)} KB (${reduction}% менше)`
      )
    }
  }
}

optimize().catch(console.error)
