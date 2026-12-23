import { readFile } from 'node:fs/promises'
import { glob } from 'node:fs/promises'
const banned = [/Jack de NeuraCode/i,/Egresado UNI/i,/fundad[ao].*20(?:20|24)/i,/25 de marzo/i,/1 abril/i,/8 abril/i,/10x/i,/93%/,/Medina Cuba Plumbing/i,/Hola Mujer/i,/\bSEAL\b/,/Megalíneas/i,/Sin fecha confirmada/i]
let failed = false
for await (const file of glob(['src/**/*.{ts,tsx}','index.html'])) {
  const text = await readFile(file,'utf8')
  for (const pattern of banned) if (pattern.test(text)) { console.error(`${file}: contenido bloqueado por ${pattern}`); failed = true }
}
const legal = JSON.parse(await readFile('src/legal.json','utf8'))
if (legal.ruc && !/^(10|15|17|20)\d{9}$/.test(legal.ruc)) { console.error('src/legal.json: el RUC debe tener 11 dígitos'); failed = true }
if (/state: 'registration_open'/.test(await readFile('src/course.ts','utf8'))) {
  const missing = ['razonSocial','ruc','domicilio','correoReclamos','condicionesAprobadas'].filter(key => !legal[key])
  if (missing.length) { console.error(`No se puede abrir la inscripción: falta ${missing.join(', ')} en src/legal.json`); failed = true }
}
if (failed) process.exit(1)
console.log('Content governance checks passed.')
