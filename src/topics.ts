// Ruta gratuita "Aprende": nueve temas en tres grupos.
// Un tema se muestra como listo solo cuando tiene `path`, su página y su resumen.
export const learnPath = '/aprende'
export type Topic = { title: string; path?: string; summary?: string; minutes?: number; youtubeId?: string }

export const waitTopic = {
  path: '/aprende/por-que-un-pedido-de-6-dias-tarda-31',
  title: 'Por qué un pedido de 6 días tarda 31',
  summary: 'Un caso explicado para encontrar dónde espera el trabajo antes de sumar IA, con un ejercicio para hacerlo con un pedido tuyo.',
  minutes: 3,
  // Id del video de YouTube. Vacío: la página muestra el dibujo del tema en su lugar.
  youtubeId: '',
}

export const topicGroups: { title: string; topics: Topic[] }[] = [
  { title: 'Ver qué frena', topics: [waitTopic, { title: 'Qué está esperando tu pedido' }, { title: 'Medir sin señalar a nadie' }] },
  { title: 'Despejar el camino', topics: [{ title: 'Qué pasos sobran y cuáles protegen' }, { title: 'El acuerdo de media página' }, { title: 'Un camino que otros puedan seguir' }] },
  { title: 'Sumar la IA con control', topics: [{ title: 'Un encargo claro para la IA' }, { title: 'Qué hace sola y qué necesita permiso' }, { title: 'Cómo saber si la IA ayudó' }] },
]

const route = topicGroups.flatMap(group => group.topics.map(topic => ({ ...topic, group: group.title })))
export const topicPosition = (path: string) => {
  const index = route.findIndex(topic => topic.path === path)
  return { number: index + 1, total: route.length, group: route[index].group, next: route[index + 1] as Topic | undefined }
}
