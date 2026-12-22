/**
 * @file Estado global de sesión y vinculación con Steam.
 * El estado vive solo en memoria: se pierde al recargar la página.
 */

/**
 * @typedef {Object} User
 * @property {string} username
 * @property {string} email
 * @property {string} status - Estado de presencia (p. ej. `'ONLINE'`).
 */

/**
 * @typedef {'unlinked'|'linked'|'skipped'} SteamStatus
 */

/**
 * @typedef {Object} AppContextValue
 * @property {User} user
 * @property {SteamStatus} steamStatus
 * @property {function(string): void} login - Recibe el correo; `username` se deriva de la parte previa a `@`.
 * @property {function({username?: string, email?: string}): void} register - Reemplaza el usuario; sin `username` usa `'Usuario_0'`.
 * @property {function(): void} linkSteam - Marca Steam como `'linked'`.
 * @property {function(): void} skipSteam - Marca Steam como `'skipped'`.
 * @property {function(): void} logout - Restablece usuario y Steam a sus valores iniciales.
 */

/** @type {import('react').Context<AppContextValue|null>} */
const AppContext = createContext(null)

/**
 * Provee el estado de sesión a todo el árbol.
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @returns {JSX.Element}
 */
import { createContext, useContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'

const GUEST = { username: 'Usuario_0', email: '', status: 'ONLINE' }

export function AppProvider({ children }) {
  const [user, setUser] = useState(GUEST)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)
  const [steamStatus, setSteamStatus] = useState('unlinked')

  const applyMe = (data) => {
    setUser({
      username: data.username || data.email?.split('@')[0] || 'Usuario_0',
      email: data.email ?? '',
      status: 'ONLINE',
    })
    setIsAuthenticated(true)
    setSteamStatus((prev) =>
      data.steam_linked ? 'linked' : prev === 'skipped' ? 'skipped' : 'unlinked'
    )
    return data
  }

  useEffect(() => {
    authService.me().then(applyMe).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const login = async (email, password) => {
    await authService.login(email, password)
    return applyMe(await authService.me())
  }

  const register = async (payload) => {
    await authService.register(payload)
    return applyMe(await authService.me())
  }

  const logout = async () => {
    try { await authService.logout() } catch { /* aunque falle, limpiamos local */ }
    setUser(GUEST)
    setIsAuthenticated(false)
    setSteamStatus('unlinked')
  }

  const linkSteam = () => setSteamStatus('linked')
  const skipSteam = () => setSteamStatus('skipped')

  return (
    <AppContext.Provider
      value={{ user, isAuthenticated, loading, steamStatus,
               login, register, logout, linkSteam, skipSteam }}
    >
      {children}
    </AppContext.Provider>
  )
}

/**
 * Accede al contexto de la aplicación.
 * @returns {AppContextValue}
 * @throws {Error} Si se invoca fuera de `AppProvider`.
 */
export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export default AppContext
