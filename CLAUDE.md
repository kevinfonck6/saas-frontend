# saas-frontend

## Stack
- React 19 + TypeScript + Vite 8
- Tailwind CSS 4
- React Router 7
- Axios con interceptores JWT
- Lucide React para íconos

## Estructura de carpetas
- src/api/          — axios configurado con interceptores JWT
- src/contexts/     — AuthContext con user, tenant, plan, loading
- src/components/   — componentes compartidos (PrivateRoute, PlanGate, layout)
- src/components/layout/ — Sidebar, AppLayout
- src/pages/        — páginas compartidas (Login, Register, Dashboard)
- src/modules/      — módulos por funcionalidad
- src/hooks/        — hooks reutilizables (useModules)
- src/types/        — interfaces TypeScript (api.ts)
- src/constants/    — constantes compartidas (plans.ts)

## Arquitectura de módulos
- Cada módulo vive en src/modules/{nombre}/pages/ y components/
- Registrar cada módulo en src/modules/registry.ts con id, label, icon, path, businessTypes, requiredPlan
- Agregar la ruta en src/App.tsx
- El Sidebar se genera dinámicamente desde registry.ts via useModules hook

## Convenciones
- Todos los componentes en .tsx, utilidades en .ts
- Interfaces y tipos en src/types/api.ts
- Constantes de planes en src/constants/plans.ts — nunca hardcodear colores o labels de planes
- Nombres de archivos en PascalCase para componentes
- Nombres de carpetas en minúsculas

## API
- Base URL desde import.meta.env.VITE_API_URL — nunca hardcodear URLs
- Instancia axios en src/api/axios.ts — siempre importar desde ahí
- El interceptor adjunta el JWT automáticamente en cada request
- El interceptor renueva el token automáticamente en errores 401

## Auth
- useAuth() para acceder a user, tenant, plan, loading, login, logout, register
- isAdmin() — verifica si el usuario es administrador
- isPremium() — verifica plan premium
- isNormalOrAbove() — verifica plan normal o superior
- isTrial() — verifica plan trial

## PlanGate
- Usar <PlanGate requiredPlan="normal"> para bloquear features por plan
- Muestra modal de upgrade automáticamente si el plan no tiene acceso

## Reglas críticas
- Nunca hardcodear URLs — siempre import.meta.env.VITE_API_URL
- Nunca duplicar planColors o planLabels — importar desde constants/plans.ts
- Todo componente nuevo debe tener sus tipos definidos
- Los listados siempre con fallback: res.data.results || []
- Manejo de errores en todos los try/catch — nunca catch vacío
- No usar window.location.href para navegar — usar navigate de React Router
- No usar dangerouslySetInnerHTML

## Módulos existentes
- inventario — CRUD productos y categorías
- clientes — CRUD clientes

## Lo que NO hacer
- No crear componentes sin TypeScript types en las props
- No hardcodear colores de planes fuera de constants/plans.ts
- No importar axios directamente — siempre usar src/api/axios.ts
- No usar any como tipo — definir interfaces reales