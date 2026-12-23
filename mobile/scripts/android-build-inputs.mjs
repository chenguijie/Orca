import { readFileSync, readdirSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { build } from 'esbuild'

const changes = readFileSync(process.argv[2], 'utf8')
  .split('\0')
  .filter(
    (file) =>
      !/\.md$|\.(test|test-fixture|fixture|ios)\.|\/(?:__tests__|__fixtures__|ios)\/|^mobile\/plugins\/ios-/.test(
        file
      )
  )

// Mobile native/config changes are direct inputs. For shared changes, trace runtime imports
// (including require'd artwork) without counting type-only imports and development tools.
const direct =
  /^mobile\/(?:(app|src|assets|locales|modules|packages|patches|plugins)\/|scripts\/build-[^/]+\.mjs$|app\.config\.js$|app\.json$|index\.js$|metro\.config\.js$|package\.json$|pnpm-.*\.yaml$|tsconfig\.json$)/
async function importsSharedChange(files) {
  if (!files.length) {
    return false
  }
  const root = resolve('mobile')
  // Expo Router includes route modules via require.context rather than static imports.
  const routes = readdirSync(resolve(root, 'app'), {
    recursive: true,
    encoding: 'utf8',
    withFileTypes: false
  })
    .filter((file) => /\.[jt]sx?$/.test(file) && !file.includes('.ios.'))
    .map((file) => resolve(root, 'app', file))
  const { metafile } = await build({
    absWorkingDir: root,
    entryPoints: ['index.js', ...routes],
    bundle: true,
    packages: 'external',
    outdir: 'build/inputs',
    write: false,
    metafile: true,
    resolveExtensions: ['js', 'jsx', 'json', 'ts', 'tsx'].flatMap((ext) => [
      '.android.' + ext,
      '.native.' + ext,
      '.' + ext
    ]),
    loader: {
      '.png': 'file',
      '.svg': 'file',
      '.ttf': 'file',
      '.webp': 'file',
      '.jpg': 'file',
      '.woff2': 'file'
    }
  })
  const inputs = new Set(
    Object.keys(metafile.inputs).map((file) => relative(process.cwd(), resolve(root, file)))
  )
  return files.some((file) => inputs.has(file))
}

const required =
  changes.some((file) => direct.test(file)) ||
  (await importsSharedChange(changes.filter((file) => file.startsWith('src/shared/'))))
console.log('build=' + required)
