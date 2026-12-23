import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'
import CourseButton, { useCourseStage } from '../components/CourseButton'
import OrderBoard from '../components/OrderBoard'
import PageMeta from '../components/PageMeta'
import SectionHeading from '../components/SectionHeading'
import useUpcoming from '../components/useUpcoming'
import { whatsappUrl } from '../config'
import { course, courseDays, isAnnounced } from '../course'
import { legal, termsVisible } from '../legal'
import { learnPath } from '../topics'

const url = `https://www.neuracode.dev${course.path}`
const schema = { '@context': 'https://schema.org', '@type': 'Course', '@id': `${url}#course`, url, name: course.title, description: course.summary, inLanguage: 'es', provider: { '@id': 'https://www.neuracode.dev/#organization', '@type': 'Organization', name: 'Neuracode', url: 'https://www.neuracode.dev' }, ...(isAnnounced && { hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'Online', startDate: course.startDate, endDate: course.endDate, courseWorkload: 'PT6H', instructor: { '@type': 'Person', '@id': 'https://www.neuracode.dev/jack-aguilar#person', name: 'Jack Aguilar' } } }) }
const minutes: [string, number][] = [['base', 10], ...[0, 1, 2].flatMap((): [string, number][] => [['explain', 11], ['practice', 5], ['questions', 18]]), ['base', 8]]
const problems = [
  'Tu equipo produce más con IA y tú tienes más por revisar.',
  'El trabajo sale antes de una mesa y espera en la siguiente.',
  'Cada quien usa la IA a su manera y nadie acordó los límites.',
  'Te preguntan si la IA ayudó y solo tienes impresiones.',
]
const takeaways = [
  ['Tu freno, con fechas', 'El recorrido de un pedido tuyo y el paso que más lo hace esperar.'],
  ['Un camino más corto', 'Qué paso se elimina, cuál se simplifica y cuál se queda porque protege algo.'],
  ['Un encargo para la IA', 'Una tarea clara, sus límites y quién la aprueba.'],
  ['Tu plan de 30 días', 'Un paso por semana y la señal que te dirá si seguir o detenerte.'],
]
const sheets = [
  { src: '/curso/hoja-recorrido.webp', title: 'El recorrido de un pedido', text: 'De 31 días, el pedido avanzó 6.' },
  { src: '/curso/hoja-decisiones.webp', title: 'Qué hacer con cada paso', text: 'Se elimina, se simplifica o se queda.' },
  { src: '/curso/hoja-reglas.webp', title: 'Reglas y aprobación', text: 'Qué hace sola, qué pide permiso y qué nunca hace.' },
]

export default function Curso() {
  const upcoming = useUpcoming(course.endsAt) && isAnnounced
  const [headline, setHeadline] = useState(course.headline)
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('titular')
    if (requested === 'sobrio' || requested === 'directo') setHeadline(requested)
  }, [])
  const stage = useCourseStage()
  const talk = stage === 'talk'
  return <><PageMeta path={course.path} title={`${course.title} | Curso en vivo de Neuracode Academy`} description={course.summary} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    <section className="page-hero sales-hero"><Container className="sales-hero-grid">
      <div><p className="sales-when">Curso en vivo por internet{upcoming && <> · <strong>{course.datesLabel}</strong></>}</p><h1>{course.headlines[headline].title}</h1><p className="sales-lead">{course.headlines[headline].lead}</p><CourseButton /><p className="sales-note">{talk && <>Charla gratuita: {course.talk.dateLabel}, {course.timeLabel}<br /></>}Curso: {course.priceLabel}, 6 horas, hasta {course.maxStudents} alumnos</p></div>
      <img className="sales-sheet" src={sheets[0].src} width="1400" height="990" alt="Hoja del cuaderno, resuelta: el recorrido de un pedido con sus días de espera y de trabajo" />
    </Container></section>

    <section className="section"><Container><SectionHeading title="Si te pasa esto, este curso es para ti" /><div className="sales-problem"><ul>{problems.map(text => <li key={text}>{text}</li>)}</ul><OrderBoard /></div></Container></section>

    <section className="section section-tint"><Container><SectionHeading title="Lo que te llevas" /><ul className="sales-take">{takeaways.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ul><CourseButton /></Container></section>

    <section className="section"><Container><SectionHeading title="Cómo funciona" /><ol className="sales-steps"><li><h3>Traes un pedido</h3><p>Uno que ya terminó. Si no puedes contarlo, usas el caso de la tienda.</p></li><li><h3>Lo trabajas en clase</h3><p>Ves la idea, el caso resuelto y llenas tu hoja. No necesitas programar.</p></li><li><h3>Resuelves tus dudas</h3><p>Casi la mitad de cada clase es para preguntas.</p></li></ol>
      <div className="class-time" role="img" aria-label="De 120 minutos: 54 de preguntas, 33 de explicación, 15 de práctica y 18 de apertura y cierre">{minutes.map(([kind, value], i) => <span key={i} className={`time-${kind}`} style={{ flexGrow: value }} />)}</div><div className="time-key"><span className="key time-questions">Preguntas, 54 min</span><span className="key time-explain">Explicación, 33 min</span><span className="key time-practice">Práctica, 15 min</span><span className="key time-base">Apertura y cierre, 18 min</span></div></Container></section>

    <section className="section section-tint"><Container><SectionHeading title="Así es el cuaderno" description="Son hojas reales del curso. Cada una viene explicada, resuelta y en blanco para tu caso. Tócalas para verlas en grande." /><div className="sales-sheets" tabIndex={0} role="group" aria-label="Hojas del cuaderno">{sheets.map(({ src, title, text }) => <figure key={src}><a href={src} target="_blank" rel="noreferrer"><img src={src} width="1400" height="990" alt={`Hoja del cuaderno: ${title}`} loading="lazy" /></a><figcaption><strong>{title}</strong> {text}</figcaption></figure>)}</div></Container></section>

    <section className="section"><Container><SectionHeading title="Programa por día" /><ol className="sales-days">{courseDays.map(({ day, title, text, sheets: names }) => <li key={day}><p className="sales-day">{day}</p><div><h3>{title}</h3><p>{text}</p></div><ul>{names.map(name => <li key={name}>{name}</li>)}</ul></li>)}</ol><CourseButton /></Container></section>

    <section className="section section-tint"><Container className="sales-teacher"><img src="/jack-aguilar-profile.webp" width="1122" height="1402" alt="Jack Aguilar" loading="lazy" /><div><h2>Enseña Jack Aguilar</h2><p>Ingeniero de software. Ha trabajado en proyectos del sector financiero y del entretenimiento, donde un cambio pasa por muchas manos antes de llegar al cliente.</p><p>De ahí sale el curso: primero se entiende el recorrido y después se decide dónde ayuda la IA.</p><Link to="/jack-aguilar" className="sales-link">Conocer su trabajo</Link></div></Container></section>

    <section className="section" id="precio"><Container><div className="sales-price"><div><h2>{course.priceLabel}</h2><p>Un solo pago. Es el precio del primer grupo.</p>{upcoming && <p><strong>{course.datesLabel}</strong><br />{course.timeLabel}, hora de Lima</p>}<CourseButton />{termsVisible && <p className="sales-note">Te devolvemos el 100 % si cancelas hasta 24 horas antes de empezar.</p>}{talk && <p className="sales-note">La inscripción aún no está abierta. En la charla gratuita conoces el curso antes de decidir.</p>}{stage === 'soon' && <p className="sales-note">La inscripción aún no está abierta. Te escribimos por WhatsApp cuando abra.</p>}</div><ul><li>Tres clases en vivo de dos horas</li><li>Un cuaderno de trabajo por día</li><li>Tu plan de 30 días</li><li>Constancia de participación de Neuracode</li><li>Grupo de {course.minStudents} a {course.maxStudents} alumnos, para que todos pregunten</li></ul></div></Container></section>

    <section className="section section-tint"><Container><SectionHeading title="Si cambias de idea" />{termsVisible ? <>{!legal.condicionesAprobadas && <p className="draft-note">Borrador. Falta tu aprobación y la revisión de un abogado.</p>}<dl className="sales-refund"><div><dt>Hasta 24 horas antes de la primera clase</dt><dd>100 %</dd></div><div><dt>Después de la primera clase y antes de la segunda</dt><dd>Dos tercios</dd></div><div><dt>Desde la segunda clase</dt><dd>Sin devolución</dd></div><div><dt>Si cancelamos o no llegamos a {course.minStudents} alumnos</dt><dd>100 %</dd></div></dl><Link to="/academy/condiciones" className="sales-link">Leer las condiciones completas</Link></> : <p>Publicaremos aquí las condiciones de devolución antes de abrir la inscripción. No se cobra nada hasta entonces.</p>}</Container></section>

    <section className="section"><Container><SectionHeading title="Preguntas frecuentes" /><div className="course-faq"><div><h3>¿Necesito saber programar?</h3><p>No. Conviene que trabajes con un equipo de tecnología o cerca de uno.</p></div><div><h3>¿Para quién no es?</h3><p>Para quien busca aprender a programar o dominar una herramienta paso a paso.</p></div><div><h3>¿Puedo contar cosas de mi empresa?</h3><p>No hace falta. Usas cargos y fechas, sin nombres ni datos reservados, o trabajas con el caso de la tienda.</p></div><div><h3>¿Me aseguran un ahorro?</h3><p>No. Aprendes a medir el tuyo, y eso depende de lo que puedas cambiar en tu equipo.</p></div><div><h3>¿La constancia es una certificación?</h3><p>No. Acredita tu participación en el curso. No es un título ni una certificación oficial.</p></div><div><h3>¿Puedo ver algo antes de decidir?</h3><p>Sí. Lee los <Link to={learnPath}>temas gratuitos</Link>{talk && <> o ven a la <a href={whatsappUrl('charla')} target="_blank" rel="noreferrer">charla gratuita</a> del {course.talk.dateLabel}, a las {course.timeLabel}</>}{talk ? '' : '.'}</p></div></div></Container></section>

    <section className="cta"><Container><h2>{talk ? course.talk.title : 'Empieza por ver dónde espera el trabajo.'}</h2>{talk ? <p>Charla gratuita, {course.talk.dateLabel}, {course.timeLabel}, hora de Lima.</p> : upcoming && <p>{course.datesLabel}, {course.timeLabel}, hora de Lima. Hasta {course.maxStudents} alumnos.</p>}<CourseButton /></Container></section>
  </>
}
