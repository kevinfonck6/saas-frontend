import { ReactNode } from 'react'
import Sidebar from './Sidebar'
import PlanLimitModal from '../PlanLimitModal'

interface AppLayoutProps {
  children: ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>
      <PlanLimitModal />
    </div>
  )
}
