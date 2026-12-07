import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const pidFile = fileURLToPath(new URL('../.vite.pid', import.meta.url))
const port = process.env.PORT ?? '5173'

const isAlive = (pid) => {
  try {
    process.kill(pid, 0)
    return true
  } catch {
    return false
  }
}

const listenersOnPort = () => {
  try {
    return execFileSync('lsof', ['-ti', `tcp:${port}`, '-sTCP:LISTEN'], {
      encoding: 'utf8',
    })
      .split('\n')
      .map((line) => Number(line.trim()))
      .filter((pid) => Number.isInteger(pid) && pid > 0)
  } catch {
    return []
  }
}

const pids = []

if (existsSync(pidFile)) {
  const pid = Number(readFileSync(pidFile, 'utf8').trim())
  if (Number.isInteger(pid) && pid > 0 && isAlive(pid)) {
    pids.push(pid)
  }
}

if (pids.length === 0) {
  pids.push(...listenersOnPort())
}

if (pids.length === 0) {
  console.log(`No hi ha cap servidor de desenvolupament actiu al port ${port}.`)
  rmSync(pidFile, { force: true })
  process.exit(0)
}

let stopped = true

for (const pid of pids) {
  try {
    process.kill(pid, 'SIGTERM')
    console.log(`Servidor de desenvolupament aturat (PID ${pid}).`)
  } catch (error) {
    stopped = false
    console.error(`No s'ha pogut aturar el procés ${pid}: ${error.message}`)
  }
}

rmSync(pidFile, { force: true })
process.exit(stopped ? 0 : 1)
