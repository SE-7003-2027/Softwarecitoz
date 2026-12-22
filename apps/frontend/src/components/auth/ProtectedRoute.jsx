import { Navigate } from 'react-router-dom'
import { useApp } from '../../hooks/useApp'

/**
 * Protege rutas privadas.
 * - Sin sesión → `/signin`.
 * - Con `requireSteam`, sin Steam vinculado → `/steam-link`.
 * Mientras se restaura la sesión (`loading`) muestra un aviso de carga.
 *
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @param {boolean} [props.requireSteam=false]
 * @returns {import('react').JSX.Element}
 */
export default function ProtectedRoute({ children, requireSteam = false }) {
  const { isAuthenticated, loading, steamStatus } = useApp()

  if (loading) {
    return <div className="p-8 text-center text-(--purple-600)">Cargando…</div>
  }
  if (!isAuthenticated) return <Navigate to="/signin" replace />
  if (requireSteam && steamStatus !== 'linked') {
    return <Navigate to="/steam-link" replace />
  }
  return children
}
