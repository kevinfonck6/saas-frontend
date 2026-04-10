import { Calendar } from 'lucide-react'
import ComingSoon from '../../components/ComingSoon'

export default function Agenda() {
  return (
    <ComingSoon
      title="Agenda"
      description="Administra citas y turnos de tus pacientes o clientes."
      icon={Calendar}
    />
  )
}