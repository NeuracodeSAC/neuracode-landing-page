// Fuente única del curso: título, precio, fechas y estado se cambian solo aquí.
// scheduled: se anuncia, sin inscripciones. registration_open: exige Libro de Reclamaciones
// completo y condiciones aprobadas (lo comprueba scripts/content-check.mjs).
export type EventState = 'draft' | 'scheduled' | 'registration_open' | 'completed' | 'archived'
export type Headline = 'sobrio' | 'directo'

export const course = {
  state: 'scheduled' as EventState,
  path: '/academy/curso-ia-para-equipos',
  title: 'Lidera un equipo que programa con IA',
  summary: 'Curso en vivo de tres días para encontrar dónde se frena el trabajo, despejarlo y darle una tarea a la IA con reglas y una forma de comprobarla.',
  // Dos titulares para probar. `headline` es el que ve todo el mundo; el otro se abre con ?titular=sobrio o ?titular=directo.
  headline: 'directo' as Headline,
  headlines: {
    sobrio: {
      title: 'Lidera un equipo que programa con IA',
      lead: 'En tres días sales con tu plan: dónde se frena el trabajo, qué despejar primero y qué tarea darle a la IA, con reglas.',
    },
    directo: {
      title: 'Tu equipo ya usa IA. En tres días sales con un plan para dirigirla.',
      lead: 'Sabrás dónde se frena el trabajo, qué despejar primero y qué tarea darle a la IA, con reglas.',
    },
  },
  price: 199,
  priceLabel: 'S/ 199',
  datesLabel: '2, 3 y 4 de febrero',
  timeLabel: '7:30 p. m.',
  startDate: '2027-02-02',
  endDate: '2027-02-04',
  endsAt: '2027-02-04T21:30:00-05:00',
  // Cierre de inscripciones, o antes si se llenan los cupos (soldOut: true).
  enrollmentEndsAt: '2027-02-01T00:00:00-05:00',
  soldOut: false,
  minStudents: 5,
  maxStudents: 20,
  talk: {
    title: 'Tu equipo programa con IA. ¿Por qué no entrega más rápido?',
    dateLabel: 'martes 26 de enero',
    endsAt: '2027-01-26T21:00:00-05:00',
  },
}

export const isAnnounced = course.state === 'scheduled' || course.state === 'registration_open'
export const isOpen = course.state === 'registration_open'

export const courseDays = [
  { day: 'Martes', title: 'Ver qué frena', text: 'Dibujas el recorrido real de un pedido y encuentras el paso que más lo hace esperar.', sheets: ['Tu recorrido', 'Tu freno', 'Tu punto de partida'] },
  { day: 'Miércoles', title: 'Despejar el camino', text: 'Decides qué paso se elimina, cuál se simplifica y cuál se queda.', sheets: ['Qué hago con cada paso', 'El acuerdo de media página', 'El camino recomendado'] },
  { day: 'Jueves', title: 'Sumar la IA con control', text: 'Escribes un encargo claro, defines cuánto control necesita y cómo aprobarlo.', sheets: ['El encargo', 'Las reglas y la aprobación', 'Cómo sabré si ayudó'] },
]

// Caso inventado para la clase, en días hábiles: [paso, espera, trabajo, motivo].
export const orderSteps: [string, number, number, string][] = [
  ['Prioridad', 4, 1, 'Los pedidos se ven solo los lunes'],
  ['Diseño', 5, 1, 'Hay otros siete pedidos antes'],
  ['Construcción', 1, 2, 'Falta el texto del mensaje'],
  ['Revisión', 4, 0.5, 'Vuelve atrás por un horario mal entendido'],
  ['Pruebas', 3, 1, 'El equipo de pruebas está ocupado'],
  ['Publicación', 8, 0.5, 'Un formulario, un permiso y solo los martes'],
]
