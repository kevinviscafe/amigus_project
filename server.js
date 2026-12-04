import { spawnSync } from 'node:child_process'
import crypto from 'node:crypto'
import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const require = createRequire(import.meta.url)

const PORT = Number(process.env.PORT) || 3001
const ADMIN_PIN = process.env.ADMIN_PIN || 'AMIGUS2026'
const DATA_FILE = path.join(__dirname, 'intercambio.json')
const DIST_DIR = path.join(__dirname, 'dist')

const DEFAULT_DATA = {
  estado: 'ABIERTO',
  participantes: [],
  asignaciones: {},
}

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_DATA, null, 2), 'utf-8')
    return structuredClone(DEFAULT_DATA)
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8')
    const parsed = JSON.parse(raw)
    return {
      estado: parsed.estado === 'SORTEADO' ? 'SORTEADO' : 'ABIERTO',
      participantes: Array.isArray(parsed.participantes) ? parsed.participantes : [],
      asignaciones: parsed.asignaciones && typeof parsed.asignaciones === 'object' ? parsed.asignaciones : {},
    }
  } catch {
    return structuredClone(DEFAULT_DATA)
  }
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8')
}

function generateToken(existingTokens) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789'
  let token = ''
  do {
    const bytes = crypto.randomBytes(8)
    token = Array.from(bytes, (b) => alphabet[b % alphabet.length]).join('')
  } while (existingTokens.has(token))
  return token
}

function isPinValid(pin) {
  return typeof pin === 'string' && pin.trim() === ADMIN_PIN
}

function createDerangement(participantes) {
  const shuffled = [...participantes]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = crypto.randomInt(0, i + 1)
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  const asignaciones = {}
  for (let i = 0; i < shuffled.length; i++) {
    const giver = shuffled[i]
    const receiver = shuffled[(i + 1) % shuffled.length]
    asignaciones[giver.token] = receiver.token
  }
  return asignaciones
}

const app = express()
app.use(express.json())

// Ensure data file exists on boot
readData()

// 1. GET /api/intercambio/estado
app.get('/api/intercambio/estado', (_req, res) => {
  const data = readData()
  res.json({
    estado: data.estado,
    participantes: data.participantes.map((p) => p.nombre),
  })
})

// 2. POST /api/intercambio/registrar
app.post('/api/intercambio/registrar', (req, res) => {
  const data = readData()
  if (data.estado !== 'ABIERTO') {
    return res.status(400).json({ error: 'El sorteo ya fue realizado. Las inscripciones están cerradas.' })
  }

  const nombre = typeof req.body?.nombre === 'string' ? req.body.nombre.trim() : ''
  const deseos = typeof req.body?.deseos === 'string' ? req.body.deseos.trim() : ''

  if (!nombre || nombre.length < 2) {
    return res.status(400).json({ error: 'Ingresa un nombre o nick válido (mínimo 2 caracteres).' })
  }

  const exists = data.participantes.some(
    (p) => p.nombre.toLowerCase() === nombre.toLowerCase()
  )
  if (exists) {
    return res.status(409).json({ error: `El nombre "${nombre}" ya está registrado en el intercambio.` })
  }

  const existingTokens = new Set(data.participantes.map((p) => p.token))
  const token = generateToken(existingTokens)

  data.participantes.push({ nombre, deseos, token })
  writeData(data)

  return res.status(201).json({ token, nombre })
})

// 3. POST /api/intercambio/sortear
app.post('/api/intercambio/sortear', (req, res) => {
  if (!isPinValid(req.body?.pin)) {
    return res.status(401).json({ error: 'PIN de organizador incorrecto.' })
  }

  const data = readData()
  if (data.estado === 'SORTEADO') {
    return res.status(400).json({ error: 'El sorteo ya se realizó anteriormente.' })
  }
  if (data.participantes.length < 2) {
    return res.status(400).json({ error: 'Se necesitan al menos 2 participantes para realizar el sorteo.' })
  }

  data.asignaciones = createDerangement(data.participantes)
  data.estado = 'SORTEADO'
  writeData(data)

  return res.json({
    ok: true,
    estado: data.estado,
    total: data.participantes.length,
  })
})

// 4. POST /api/intercambio/admin
app.post('/api/intercambio/admin', (req, res) => {
  if (!isPinValid(req.body?.pin)) {
    return res.status(401).json({ error: 'PIN de organizador incorrecto.' })
  }

  const data = readData()
  // Never expose asignaciones here so the organizer keeps the surprise
  return res.json({
    estado: data.estado,
    participantes: data.participantes.map((p) => ({
      nombre: p.nombre,
      token: p.token,
    })),
  })
})

// 5. DELETE /api/intercambio/participante/:nombre
app.delete('/api/intercambio/participante/:nombre', (req, res) => {
  if (!isPinValid(req.body?.pin)) {
    return res.status(401).json({ error: 'PIN de organizador incorrecto.' })
  }

  const data = readData()
  if (data.estado !== 'ABIERTO') {
    return res.status(400).json({ error: 'No se pueden eliminar participantes después de sortear. Reinicia el evento primero.' })
  }

  const target = decodeURIComponent(req.params.nombre || '').trim().toLowerCase()
  const next = data.participantes.filter((p) => p.nombre.toLowerCase() !== target)

  if (next.length === data.participantes.length) {
    return res.status(404).json({ error: 'Participante no encontrado.' })
  }

  data.participantes = next
  writeData(data)

  return res.json({
    ok: true,
    participantes: data.participantes.map((p) => p.nombre),
  })
})

// 6. POST /api/intercambio/reiniciar
app.post('/api/intercambio/reiniciar', (req, res) => {
  if (!isPinValid(req.body?.pin)) {
    return res.status(401).json({ error: 'PIN de organizador incorrecto.' })
  }

  const fresh = structuredClone(DEFAULT_DATA)
  writeData(fresh)
  return res.json({ ok: true, estado: fresh.estado })
})

// 7. GET /api/intercambio/boleto/:token
app.get('/api/intercambio/boleto/:token', (req, res) => {
  const data = readData()
  const token = (req.params.token || '').trim()
  const participante = data.participantes.find((p) => p.token === token)

  if (!participante) {
    return res.status(404).json({ error: 'Boleto no encontrado o enlace inválido.' })
  }

  const response = {
    estado: data.estado,
    participante: {
      nombre: participante.nombre,
      deseos: participante.deseos,
    },
  }

  if (data.estado === 'SORTEADO') {
    const assignedToken = data.asignaciones[token]
    const assigned = data.participantes.find((p) => p.token === assignedToken)
    if (assigned) {
      response.asignadoA = {
        nombre: assigned.nombre,
        deseos: assigned.deseos,
      }
    }
  }

  return res.json(response)
})

// Auto-build dist/ in production if missing (e.g. hosts that only run `npm install` + `npm start`)
const distIndex = path.join(DIST_DIR, 'index.html')
if (process.env.NODE_ENV === 'production' || !fs.existsSync(distIndex)) {
  if (!fs.existsSync(distIndex)) {
    console.log('[AmigUs] No se encontró dist/index.html. Compilando build de producción...')
    const vitePkgPath = require.resolve('vite/package.json')
    const vitePkg = require(vitePkgPath)
    const viteBinRel = typeof vitePkg.bin === 'string' ? vitePkg.bin : vitePkg.bin.vite
    const viteBin = path.resolve(path.dirname(vitePkgPath), viteBinRel)
    const buildResult = spawnSync(process.execPath, [viteBin, 'build'], {
      cwd: __dirname,
      stdio: 'inherit',
    })
    if (buildResult.status !== 0) {
      console.error('[AmigUs] Error al compilar la build de producción.')
    }
  }
}

// Serve Vite production build if dist/ exists
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR))
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
      return res.sendFile(path.join(DIST_DIR, 'index.html'))
    }
    return next()
  })
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`AmigUs server running on http://0.0.0.0:${PORT}`)
})
