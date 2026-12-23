import { useEffect, useState } from 'react'
// El HTML estático se genera antes del evento; al abrir la página se comprueba si ya pasó.
export default function useUpcoming(endsAt: string) {
  const [upcoming, setUpcoming] = useState(true)
  useEffect(() => setUpcoming(Date.now() < Date.parse(endsAt)), [endsAt])
  return upcoming
}
