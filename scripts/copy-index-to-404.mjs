
import { copyFile } from 'node:fs/promises'

await copyFile('dist/index.html', 'dist/404.html')

console.log('404.html created successfully')
