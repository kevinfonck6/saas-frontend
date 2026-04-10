import { UtensilsCrossed } from 'lucide-react'
import ComingSoon from '../../components/ComingSoon'

export default function Mesas() {
  return (
    <ComingSoon
      title="Mesas"
      description="Gestiona las mesas de tu restaurante y los pedidos en tiempo real."
      icon={UtensilsCrossed}
    />
  )
}