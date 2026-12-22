import { useState, useCallback } from 'react'
import { useApp } from './useApp'

/**
 * Centraliza las operaciones de autenticación contra el backend.
 *
 * @returns {{
 *   user: Object,
 *   steamStatus: string,
 *   isLoading: boolean,
 *   error: string|null,
 *   clearError: () => void,
 *   login: (credentials: {email: string, password: string}) => Promise<Object|null>,
 *   register: (userData: {username: string, email: string, password: string}) => Promise<Object|null>,
 *   logout: () => Promise<void>
 * }}
 */
export function useAuth() {
  const {
    user,
    steamStatus,
    login: contextLogin,
    register: contextRegister,
    logout: contextLogout,
  } = useApp()

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const clearError = useCallback(() => setError(null), [])

  /**
   * Inicia sesión.
   * @param {{email: string, password: string}} credentials
   * @returns {Promise<Object|null>} Datos de `/auth/me`, o `null` si falló (ver `error`).
   */
  const login = useCallback(
    async ({ email, password }) => {
      setIsLoading(true)
      setError(null)
      try {
        return await contextLogin(email.trim(), password)
      } catch (err) {
        setError(err.message || 'No se pudo iniciar sesión.')
        return null
      } finally {
        setIsLoading(false)
      }
    },
    [contextLogin],
  )

  /**
   * Crea la cuenta e inicia sesión.
   * @param {{username: string, email: string, password: string}} userData
   * @returns {Promise<Object|null>} Datos de `/auth/me`, o `null` si falló (ver `error`).
   */
  const register = useCallback(
    async ({ username, email, password }) => {
      setIsLoading(true)
      setError(null)
      try {
        return await contextRegister({
          username: username.trim(),
          email: email.trim(),
          password,
        })
      } catch (err) {
        setError(err.message || 'No se pudo completar el registro.')
        return null
      } finally {
        setIsLoading(false)
      }
    },
    [contextRegister],
  )

  /** Cierra la sesión en el backend y limpia el estado local. */
  const logout = useCallback(async () => {
    setError(null)
    await contextLogout()
  }, [contextLogout])

  return { user, steamStatus, isLoading, error, clearError, login, register, logout }
}
