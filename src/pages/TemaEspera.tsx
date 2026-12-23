import OrderBoard from '../components/OrderBoard'
import TopicLayout from '../components/TopicLayout'
import { orderSteps } from '../course'
import { waitTopic } from '../topics'

const url = `https://www.neuracode.dev${waitTopic.path}`
const summary = ['Un pedido puede pasar más tiempo esperando que en manos de alguien. En el ejemplo, 25 de 31 días son de espera.', 'En el ejemplo, reducir a la mitad una sola espera rinde más que hacer todo al doble de velocidad.', 'Para ver la espera bastan tres fechas por paso: cuándo llegó, cuándo se empezó y cuándo se entregó.']
const number = (value: number) => String(value).replace('.', ',')
const plainText = [`# ${waitTopic.title}`, `Autor: Jack Aguilar, Neuracode. ${url}`, '', ...summary.map(item => `- ${item}`), '', '## El caso (inventado, en días hábiles)', ...orderSteps.map(([step, wait, work, reason]) => `- ${step}: ${number(wait)} de espera y ${number(work)} de trabajo. ${reason}.`), '', '## Ejercicio', 'Toma un pedido mío ya terminado, pídeme las tres fechas de cada paso y calcula la espera.'].join('\n')

const sources = <><li>Eliyahu Goldratt y Jeff Cox, <cite>La meta</cite> (1984).</li><li>DORA, <a href="https://dora.dev/capabilities/work-visibility-in-value-stream/" target="_blank" rel="noreferrer">Visibilidad del trabajo en el flujo de valor</a> (en inglés).</li></>

export default function TemaEspera() {
  return <TopicLayout topic={waitTopic} drawing={<OrderBoard />} summary={summary} plainText={plainText} sources={sources}>
    <h2>El pedido parecía pequeño</h2>
    <p>Una tienda quiere avisar a sus clientes que su compra está lista para recoger. Es un mensaje. Sin embargo, llega a los clientes 31 días después.</p>
    <p>Es un caso inventado, para que puedas pensar en el tuyo sin contar datos de tu empresa. Así se reparte el tiempo, en días hábiles:</p>
    <ul className="order-steps">{orderSteps.map(([step, wait, work, reason]) => <li key={step}><strong>{step}</strong><span className="order-bar" aria-hidden="true"><i className="is-wait" style={{ width: `${wait * 10}%` }} /><i className="is-work" style={{ width: `${work * 10}%` }} /></span><span>{number(wait)} de espera y {number(work)} de trabajo. {reason}.</span></li>)}</ul>
    <h2>Correr más o esperar menos</h2>
    <p>Imagina dos mejoras. En la primera, todos trabajan al doble de velocidad. En la segunda, solo se reduce a la mitad la espera para publicar, de 8 a 4 días.</p>
    <div className="topic-compare"><p><strong>28 días</strong>si todos trabajan al doble</p><p><strong>27 días</strong>si baja una sola espera</p></div>
    <p>La IA suele acelerar el trabajo, es decir, la primera mejora. Por eso conviene atender antes la espera. Eliyahu Goldratt lo explicó en <cite>La meta</cite> (1984): mejorar un paso que no es el freno no mejora el resultado.</p>
    <h2>Hazlo hoy con un pedido tuyo</h2>
    <ol><li>Elige un pedido que ya terminó.</li><li>Anota de cada paso cuándo llegó, cuándo se empezó y cuándo se entregó. Los correos y mensajes guardan esas fechas.</li><li>Suma los días de espera y los de trabajo.</li><li>Marca la espera más larga y pregunta: ¿qué estaba esperando el pedido? No preguntes quién se demoró.</li></ol>
  </TopicLayout>
}
