import { LucideIcon } from 'lucide-react'

interface ComingSoonProps {
  title: string
  description: string
  icon: LucideIcon
}

export default function ComingSoon({ title, description, icon: Icon }: ComingSoonProps) {
  return (
    <div className="p-8">
      <div className="max-w-md mx-auto text-center py-20">
        <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Icon size={28} className="text-indigo-400" />
        </div>
        <h1 className="text-xl font-semibold text-gray-900 mb-2">{title}</h1>
        <p className="text-gray-500 text-sm">{description}</p>
        <span className="inline-block mt-4 text-xs bg-amber-100 text-amber-700 border border-amber-200 px-3 py-1 rounded-full">
          Próximamente
        </span>
      </div>
    </div>
  )
}