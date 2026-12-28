/**
 * @file Estado global de sesión y vinculación con Steam.
 *
 * La sesión vive en cookies httpOnly que pone el backend. Al cargar la página
 * se pregunta a `GET /auth/me` quién es el usuario, así la sesión sobrevive
 * a las recargas.
 */

/**
 * @typedef {Object} User
 * @property {string} username
 * @property {string} email
 * @property {string} status
 */

/**
 * @typedef {'unlinked'|'linked'} SteamStatus
 */

/**
 * @typedef {Object} AppContextValue
 * @property {User} user
 * @property {SteamStatus} steamStatus
 * @property {boolean} isAuthenticated
 * @property {boolean} loading - `true` mientras se restaura la sesión al cargar.
 * @property {function(string, string): Promise<Object>} login - Devuelve los datos de `/auth/me`.
 * @property {function({username: string, email: string, password: string}): Promise<Object>} register
 * @property {function(): Promise<void>} logout
 */

import { useCallback, useEffect, useMemo, useState } from 'react'
import AppContext from './AppContext'
import * as authService from '../services/authService'

/** @type {Readonly<User>} */
const INITIAL_USER = Object.freeze({
  username: 'Usuario_0',
  email: '',
  status: 'ONLINE',
})

/**
 * Provee el estado de sesión a todo el árbol.
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @returns {import('react').JSX.Element}
 */
export function AppProvider({ children }) {
  const [user, setUser] = useState(INITIAL_USER)
  const [steamStatus, setSteamStatus] = useState('unlinked')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  /** Copia al estado lo que responde `/auth/me`. */
  const applyMe = useCallback((data) => {
    setUser({
      username: data.username || data.email?.split('@')[0] || INITIAL_USER.username,
      email: data.email ?? '',
      status: 'ONLINE',
    })
    setSteamStatus(data.steam_linked ? 'linked' : 'unlinked')
    setIsAuthenticated(true)
    return data
  }, [])

  const clearSession = useCallback(() => {
    setUser(INITIAL_USER)
    setSteamStatus('unlinked')
    setIsAuthenticated(false)
  }, [])

  // Restaura la sesión al cargar la página.
  useEffect(() => {
    let active = true
    authService
      .me()
      .then((data) => active && applyMe(data))
      .catch(() => {})
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [applyMe])

  const login = useCallback(
    async (email, password) => {
      await authService.login(email, password)
      return applyMe(await authService.me())
    },
    [applyMe],
  )

  const register = useCallback(
    async (payload) => {
      await authService.register(payload)
      return applyMe(await authService.me())
    },
    [applyMe],
  )

  const logout = useCallback(async () => {
    try {
      await authService.logout()
    } catch {
      // Aunque falle la petición, se limpia la sesión local.
    }
    clearSession()
  }, [clearSession])

  const value = useMemo(
    () => ({ user, steamStatus, isAuthenticated, loading, login, register, logout }),
    [user, steamStatus, isAuthenticated, loading, login, register, logout],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
