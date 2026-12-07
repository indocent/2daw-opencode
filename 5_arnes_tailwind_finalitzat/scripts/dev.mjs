import { spawn } from 'node:child_process'
import { rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const viteBin = fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url))
const pidFile = fileURLToPath(new URL('../.vite.pid', import.meta.url))

const child = spawn(process.execPath, [viteBin, ...process.argv.slice(2)], {
  cwd: root,
  stdio: 'inherit',
})

writeFileSync(pidFile, `${child.pid}\n`)

const cleanPidFile = () => rmSync(pidFile, { force: true })

child.on('error', (error) => {
  cleanPidFile()
  console.error(`No s'ha pogut iniciar Vite: ${error.message}`)
  process.exit(1)
})

child.on('exit', (code, signal) => {
  cleanPidFile()
  process.exitCode = code ?? (signal ? 1 : 0)
})

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal))
}
