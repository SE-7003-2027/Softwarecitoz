import { Navigate } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useApp()
  if (loading) return <div className="p-8 text-center">Cargando…</div>
  if (!isAuthenticated) return <Navigate to="/signin" replace />
  return children
}