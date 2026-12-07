#!/usr/bin/env node
// Executa build, check i screenshot en aquest ordre. Si el build falla, s'atura.
// Si check falla, encara genera les captures perquè la persona pugui revisar-les.
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const steps = ['build', 'check', 'screenshot']
let failed = false

for (const step of steps) {
  console.log(`\n> npm run ${step}`)
  const result = spawnSync('npm', ['run', step], {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  })
  if (result.error) {
    console.error(`ERROR verify · no s'ha pogut executar npm run ${step}: ${result.error.message}`)
    failed = true
    break
  }
  if (result.status !== 0) {
    failed = true
    if (step === 'build') break
  }
}

if (failed) console.error('\nVERIFY ERROR (revisa les sortides anteriors)')
else console.log('\nVERIFY OK (build + check + screenshot)')

process.exit(failed ? 1 : 0)
