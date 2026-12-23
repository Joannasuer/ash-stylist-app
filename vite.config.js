import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), {
    name: 'ash-startup',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html']
      const asset = path => bundle[path.slice(1)]
      // Render the first screen even if asset requests stall.
      const html = String(page.source).replace(
        /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g,
        (_, path) => '<style>' + asset(path).source + '</style>'
      )
      if (html === page.source) this.error('Expected an ASH stylesheet')
      page.source = html
      // A single document can also recover from an unreachable JS asset.
      const standalone = html.replace(
        /<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/,
        (_, path) => {
          const entry = asset(path)
          if (entry.imports.length || entry.dynamicImports.length) this.error('Expected one ASH entry bundle')
          return '<script type="module">' + entry.code.replace(/<\/script/gi, '<\\/script') + '</script>'
        }
      )
      if (standalone === html) this.error('Expected an ASH entry script')
      this.emitFile({ type: 'asset', fileName: 'open.html', source: standalone })
    },
  }],
})