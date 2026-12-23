import Button from './Button'
import useUpcoming from './useUpcoming'
import { whatsappUrl, type ContactIntent } from '../config'
import { course, isAnnounced, isOpen } from '../course'

// El mismo botón en toda la página. Primero invita a la charla, después a inscribirse y al final al próximo grupo.
export function useCourseStage() {
  const beforeTalk = useUpcoming(course.talk.endsAt)
  const beforeClose = useUpcoming(course.enrollmentEndsAt)
  if (!isAnnounced || course.soldOut || !beforeClose) return 'next'
  if (beforeTalk) return 'talk'
  return isOpen ? 'enroll' : 'soon'
}
const actions: Record<ReturnType<typeof useCourseStage>, [string, ContactIntent]> = {
  talk: ['Reservar mi lugar en la charla', 'charla'],
  enroll: [`Inscribirme por ${course.priceLabel}`, 'curso'],
  soon: ['Avisarme cuando abra', 'aviso'],
  next: ['Avisarme del próximo grupo', 'academy'],
}

export default function CourseButton({ className }: { className?: string }) {
  const [label, intent] = actions[useCourseStage()]
  return <Button className={className} href={whatsappUrl(intent)} target="_blank" rel="noreferrer">{label}</Button>
}
