import { spawn, spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const distIndex = path.join(distDir, 'index.html')
const port = process.env.PORT || '3000'
const host = '0.0.0.0'

const require = createRequire(import.meta.url)

// Si el host (ej. ZentexNode) solo ejecuta `npm install` y `npm start` sin fase previa de build,
// compilamos automáticamente el proyecto para que nunca falle por falta de `dist/`.
if (!existsSync(distIndex)) {
  console.log('[AmigUs] No se encontró dist/index.html. Compilando build de producción...')
  const vitePkgPath = require.resolve('vite/package.json')
  const vitePkg = require(vitePkgPath)
  const viteBinRel = typeof vitePkg.bin === 'string' ? vitePkg.bin : vitePkg.bin.vite
  const viteBin = path.resolve(path.dirname(vitePkgPath), viteBinRel)

  const buildResult = spawnSync(process.execPath, [viteBin, 'build'], {
    cwd: rootDir,
    stdio: 'inherit',
  })

  if (buildResult.status !== 0) {
    console.error('[AmigUs] Error al compilar la build de producción.')
    process.exit(buildResult.status ?? 1)
  }
}

const servePkgPath = require.resolve('serve/package.json')
const servePkg = require(servePkgPath)
const serveBinRel = typeof servePkg.bin === 'string' ? servePkg.bin : servePkg.bin.serve
const serveBin = path.resolve(path.dirname(servePkgPath), serveBinRel)

const listenUrl = `tcp://${host}:${port}`
console.log(`[AmigUs] Iniciando servidor de producción con serve en http://${host}:${port}`)

const child = spawn(
  process.execPath,
  [serveBin, '-s', 'dist', '-l', listenUrl, '--no-clipboard'],
  {
    cwd: rootDir,
    stdio: 'inherit',
  }
)

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    if (!child.killed) {
      child.kill(signal)
    }
  })
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal)
  } else {
    process.exit(code ?? 0)
  }
})
