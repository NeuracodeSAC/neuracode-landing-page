import { Link } from 'react-router-dom'
import Container from '../components/Container'
import PageMeta from '../components/PageMeta'
import { learnPath, topicGroups } from '../topics'

export default function Aprende() {
  return <><PageMeta path={learnPath} title="Aprende a sumar IA a tu equipo | Neuracode" description="Una ruta gratuita de nueve temas para ver qué frena el trabajo, despejar el camino y sumar la IA con control." />
    <section className="page-hero learn-hero"><Container className="learn"><h1>Aprende, paso a paso.</h1><p>Nueve temas gratuitos, en orden. Cada uno trae una idea, un caso y un ejercicio corto.</p></Container></section>
    <section className="section"><Container className="learn">{topicGroups.map((group, g) => <section key={group.title}><h2>{group.title}</h2><ol>{group.topics.map((topic, t) => <li key={topic.title} className={topic.path ? undefined : 'is-soon'}><span>{g * 3 + t + 1}</span>{topic.path ? <Link to={topic.path}>{topic.title}</Link> : <span>{topic.title}</span>}<span className="learn-state">{topic.path ? `${topic.youtubeId ? 'Video y lectura' : 'Lectura'}, ${topic.minutes} min` : 'En preparación'}</span>{topic.path && <p>{topic.summary}</p>}</li>)}</ol></section>)}</Container></section>
  </>
}
