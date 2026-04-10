import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import PrivateRoute from './components/PrivateRoute'
import AppLayout from './components/layout/AppLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Inventario from './modules/inventario/pages/Inventario'
import Clientes from './modules/clientes/pages/Clientes'
import Ventas from './pages/placeholders/Ventas'
import Reportes from './pages/placeholders/Reportes'
import Mesas from './pages/placeholders/Mesas'
import Celdas from './pages/placeholders/Celdas'
import Agenda from './pages/placeholders/Agenda'
import Configuracion from './pages/placeholders/Configuracion'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/*"
            element={
              <PrivateRoute>
                <AppLayout>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/inventario" element={<Inventario />} />
                    <Route path="/clientes" element={<Clientes />} />
                    <Route path="/ventas" element={<Ventas />} />
                    <Route path="/reportes" element={<Reportes />} />
                    <Route path="/mesas" element={<Mesas />} />
                    <Route path="/celdas" element={<Celdas />} />
                    <Route path="/agenda" element={<Agenda />} />
                    <Route path="/configuracion" element={<Configuracion />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                  </Routes>
                </AppLayout>
              </PrivateRoute>
            }
          />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}