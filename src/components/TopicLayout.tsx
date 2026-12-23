import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'
import Container from './Container'
import PageMeta from './PageMeta'
import { course } from '../course'
import { learnPath, topicPosition } from '../topics'

type Props = {
  topic: { path: string; title: string; summary: string; minutes: number; youtubeId: string }
  drawing: ReactNode
  summary: string[]
  plainText: string
  sources: ReactNode
  children: ReactNode
}

// Marco común de los temas: video o dibujo, resumen, texto, fuentes, siguiente tema y un solo llamado al curso.
export default function TopicLayout({ topic, drawing, summary, plainText, sources, children }: Props) {
  const [notice, setNotice] = useState('')
  const { number, total, group, next } = topicPosition(topic.path)
  const url = `https://www.neuracode.dev${topic.path}`
  const schema = { '@context': 'https://schema.org', '@type': 'Article', '@id': `${url}#article`, url, headline: topic.title, description: topic.summary, inLanguage: 'es', author: { '@type': 'Person', '@id': 'https://www.neuracode.dev/jack-aguilar#person', name: 'Jack Aguilar', url: 'https://www.neuracode.dev/jack-aguilar' }, publisher: { '@id': 'https://www.neuracode.dev/#organization' } }
  const copy = async () => {
    try { await navigator.clipboard.writeText(plainText); setNotice('Copiado. Pégalo en tu asistente y pídele que te guíe con un pedido tuyo.') }
    catch { setNotice('No se pudo copiar en este navegador.') }
  }
  return <><PageMeta path={topic.path} title={`${topic.title} | Neuracode`} description={topic.summary} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <article className="topic">
      <header className="page-hero"><Container><p className="topic-path"><Link to={learnPath}>Aprende</Link> / {group} / Tema {number} de {total}</p><h1>{topic.title}</h1><p>Por <Link to="/jack-aguilar">Jack Aguilar</Link>. Lectura de {topic.minutes} minutos.</p></Container></header>
      <Container className="topic-body">
        {topic.youtubeId ? <div className="topic-video"><iframe src={`https://www.youtube-nocookie.com/embed/${topic.youtubeId}`} title={`Video: ${topic.title}`} allowFullScreen /></div> : drawing}
        <section className="topic-summary"><h2>En un minuto</h2><ul>{summary.map(item => <li key={item}>{item}</li>)}</ul><button type="button" className="button button--secondary" onClick={copy}>Copiar el tema para tu asistente de IA</button><p role="status">{notice}</p></section>
        {children}
        <section className="topic-sources"><h2>Fuentes</h2><ul>{sources}</ul></section>
        <p className="topic-next">{next?.path ? <>Siguiente tema: <Link to={next.path}>{next.title}</Link></> : <>{next && <>El siguiente tema, «{next.title}», está en preparación. </>}<Link to={learnPath}>Ver la ruta completa</Link></>}</p>
        <aside className="section-cta" aria-label="Curso en vivo"><div><h3>Trabájalo con un caso tuyo.</h3><p>En el curso en vivo llenas tu hoja y resuelves tus dudas.</p></div><Button to={course.path}>Ver el curso</Button></aside>
      </Container>
    </article>
  </>
}
