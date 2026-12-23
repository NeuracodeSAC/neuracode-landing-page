import Container from '../components/Container'
import PageMeta from '../components/PageMeta'
import { course } from '../course'
import { legal } from '../legal'

export default function Condiciones() {
  return <><PageMeta path="/academy/condiciones" title="Condiciones del curso | Neuracode Academy" description="Devoluciones, comprobante, constancia de participación y uso de datos en los cursos de Neuracode Academy." />
    <section className="page-hero"><Container><p className="eyebrow">Neuracode Academy</p><h1>Condiciones del curso.</h1></Container></section>
    <section className="section"><Container className="topic-body">
      {!legal.condicionesAprobadas && <p className="draft-note">Borrador. No se publica hasta que lo revisen un abogado y un contador.</p>}
      <h2>Devoluciones</h2><ul><li>Si Neuracode cancela o no se completan {course.minStudents} alumnos, devolvemos el 100 % o te pasamos al siguiente grupo. Tú eliges.</li><li>Si cancelas hasta 24 horas antes de la primera clase, devolvemos el 100 %.</li><li>Si cancelas después de la primera clase y antes de la segunda, devolvemos dos tercios del precio.</li><li>Desde la segunda clase no hay devolución por cambio de decisión. Si faltas a una clase, puedes tomarla en el siguiente grupo sin costo.</li><li>Si el curso no corresponde a lo ofrecido, escríbenos y lo revisaremos. Esta política no limita los derechos que te da la ley.</li></ul><p>Devolvemos por el mismo medio de pago en un máximo de 7 días hábiles.</p>
      <h2>Comprobante</h2><p>Lo recibes cuando se registra tu pago. Si necesitas factura, envía el RUC y la razón social antes de pagar.</p>
      <h2>Constancia de participación</h2><p>La emite Neuracode, con tu nombre, los temas, las fechas y las 6 horas. Se entrega a quien asiste al menos a dos de las tres clases. No es un título, un grado ni una certificación oficial.</p>
      <h2>Tus datos</h2><p>Usamos tu nombre y tu WhatsApp para gestionar la inscripción. Solo te enviaremos otras novedades si lo autorizas.</p>
    </Container></section>
  </>
}
