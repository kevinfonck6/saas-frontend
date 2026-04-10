import { ShoppingCart } from 'lucide-react'
import ComingSoon from '../../components/ComingSoon'

export default function Ventas() {
  return (
    <ComingSoon
      title="Ventas"
      description="Registra ventas, genera facturas y lleva el control de tus ingresos."
      icon={ShoppingCart}
    />
  )
}