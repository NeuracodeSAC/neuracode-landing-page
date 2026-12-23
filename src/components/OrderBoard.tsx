import { orderSteps } from '../course'

const total = orderSteps.reduce((sum, [, wait, work]) => sum + wait + work, 0)
const isWork = (time: number) => {
  let start = 0
  for (const [, wait, work] of orderSteps) {
    if (time < start + wait + work) return time >= start + wait
    start += wait + work
  }
  return false
}
const days = Array.from({ length: total }, (_, day) => {
  const row = Math.floor(day / 7)
  const reversed = row % 2 === 1
  const halves = [isWork(day + 0.25), isWork(day + 0.75)]
  return { day, x: (reversed ? 6 - (day % 7) : day % 7) * 100, y: row * 104, halves: reversed ? halves.reverse() : halves }
})

export default function OrderBoard() {
  return <figure className="order-board"><svg viewBox="0 0 700 516" role="img" aria-label="Tablero de 31 días: 25 de espera y 6 de trabajo, hasta que el cliente recibe su pedido.">
    {days.map(({ day, x, y, halves }) => <g key={day}>
      <clipPath id={`day-${day}`}><rect x={x + 3} y={y + 3} width="94" height="92" rx="12" /></clipPath>
      <g clipPath={`url(#day-${day})`}><rect x={x} y={y} width="100" height="100" className={halves[0] ? 'is-work' : 'is-wait'} />{halves[0] !== halves[1] && <rect x={x + 50} y={y} width="50" height="100" className={halves[1] ? 'is-work' : 'is-wait'} />}</g>
      <text x={x + 14} y={y + 36} className={halves[0] ? 'on-work' : undefined}>{day + 1}</text>
    </g>)}
    <g transform="translate(322 432)"><rect y="8" width="50" height="46" rx="5" fill="#fff" stroke="#0b1220" strokeWidth="3" /><path d="M0 28h50M25 8v46" stroke="#a020f0" strokeWidth="6" /><path d="M50 22h18l13 16v16H50z" fill="#0b1220" /><path d="M57 28h9l7 10H57z" fill="#fff" /><circle cx="17" cy="56" r="9" fill="#0b1220" stroke="#fff" strokeWidth="2" /><circle cx="65" cy="56" r="9" fill="#0b1220" stroke="#fff" strokeWidth="2" /></g>
    <text x="432" y="462">El cliente</text><text x="432" y="494">lo recibe</text>
  </svg><figcaption><span className="key is-work">6 días de trabajo</span><span className="key is-wait">25 días de espera</span><span>Caso creado para la clase</span></figcaption></figure>
}
