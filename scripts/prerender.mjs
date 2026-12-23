import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { course, learnPath, render, waitTopic } from '../dist-ssr/entry-server.js'

const pages = {
  '/': ['Neuracode | Consultoría de IA, Automatización y Agentes','Diseñamos e implementamos automatización con IA, agentes, analítica y software para empresas. Discovery, pilotos, integración, evaluación y formación.'],
  '/empresas': ['Consultoría de IA y Automatización para Empresas | Neuracode','Discovery, pilotos e implementación de automatización, agentes y sistemas de IA. Claude, OpenAI/Codex, Google Vertex AI, AWS Bedrock, datos, APIs y Secure SDLC.'],
  '/academy': ['Neuracode Academy | Formación en IA, Agentes y AI Engineering','Talleres y formación práctica para profesionales y equipos en IA, LLMs, agentes, AI Engineering, AI Coding y adopción segura.'],
  '/casos': ['Casos y Experiencia en IA, Automatización y Software | Neuracode','Proyectos, experiencia profesional y trabajo técnico en automatización, agentes, datos, software empresarial y Secure / Agentic SDLC.'],
  '/jack-aguilar': ['Jack Aguilar | Consultor de IA, Automatización y Agentes','Ingeniero de software y consultor en IA. Diseño automatizaciones, agentes y sistemas integrados a procesos, datos, APIs y software empresarial.'],
  '/recursos': ['Recursos de IA, Agentes y Software | Neuracode','Videos, notas, guías y charlas sobre automatización, agentes de IA, LLMs, AI Engineering, Secure SDLC, datos y adopción empresarial.'],
  '/contacto': ['Contacto | Neuracode','Conversa con Neuracode sobre IA, automatización, agentes, software, formación corporativa o Neuracode Academy.'],
}
const legal = JSON.parse(await readFile('src/legal.json','utf8'))
const drafts = process.env.VITE_SHOW_DRAFTS === '1'
const complaintsBookReady = Boolean(legal.razonSocial && legal.ruc && legal.domicilio && legal.correoReclamos)
pages[course.path] = [`${course.title} | Curso en vivo de Neuracode Academy`,course.summary]
pages[learnPath] = ['Aprende a sumar IA a tu equipo | Neuracode','Una ruta gratuita de nueve temas para ver qué frena el trabajo, despejar el camino y sumar la IA con control.']
pages[waitTopic.path] = [`${waitTopic.title} | Neuracode`,waitTopic.summary]
if (legal.condicionesAprobadas || drafts) pages['/academy/condiciones'] = ['Condiciones del curso | Neuracode Academy','Devoluciones, comprobante, constancia de participación y uso de datos en los cursos de Neuracode Academy.']
if (complaintsBookReady || drafts) pages['/libro-de-reclamaciones'] = ['Libro de Reclamaciones | Neuracode','Libro de Reclamaciones virtual de Neuracode, conforme al Código de Protección y Defensa del Consumidor.']
const escapeAttribute = value => value.replaceAll('&','&amp;').replaceAll('"','&quot;')
const base = await readFile('dist/index.html','utf8')
for (const [route,[title,description]] of Object.entries(pages)) {
  const url = `https://www.neuracode.dev${route === '/' ? '' : route}`
  const body = render(route)
  const html = base
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${escapeAttribute(description)}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${url}" />`)
    .replace(/(<meta property="og:title" content=").*?(" \/>)/, `$1${escapeAttribute(title)}$2`)
    .replace(/(<meta property="og:description" content=").*?(" \/>)/, `$1${escapeAttribute(description)}$2`)
    .replace(/(<meta property="og:url" content=").*?(" \/>)/, `$1${url}$2`)
    .replace(/(<meta name="twitter:title" content=").*?(" \/>)/, `$1${escapeAttribute(title)}$2`)
    .replace(/(<meta name="twitter:description" content=").*?(" \/>)/, `$1${escapeAttribute(description)}$2`)
  const directory = route === '/' ? 'dist' : `dist${route}`
  await mkdir(directory,{recursive:true})
  await writeFile(`${directory}/index.html`,html)
}
const urls = Object.keys(pages).map(route => `  <url><loc>https://www.neuracode.dev${route}</loc></url>`).join('\n')
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
if (complaintsBookReady) {
  const { razonSocial, ruc, domicilio, correoReclamos } = legal
  await mkdir('dist/api',{recursive:true})
  await copyFile('server/reclamo.php','dist/api/reclamo.php')
  await writeFile('dist/api/proveedor.json',JSON.stringify({ razonSocial, ruc, domicilio, correoReclamos }))
}
await rm('dist-ssr',{recursive:true,force:true})
