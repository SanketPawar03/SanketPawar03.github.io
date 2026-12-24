import {build} from 'vite'
import {writeFile} from 'node:fs/promises'

// Keep both the editable source and the published files in the Pages branch.
const result = await build({
  base: './',
  publicDir: false,
  build: {
    write: false,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: 'main.jsx',
      output: {
        entryFileNames: 'portfolio.js',
        assetFileNames: asset => asset.names[0]?.endsWith('.css')
          ? 'portfolio.css'
          : '[name][extname]'
      }
    }
  }
})

for (const asset of result.output) {
  await writeFile(asset.fileName, asset.type === 'chunk' ? asset.code : asset.source)
}
