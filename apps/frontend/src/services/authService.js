/**
 * @file Llamadas de cuenta y vinculación con Steam. Cada función corresponde
 * a un endpoint del backend, así las páginas no conocen las URLs.
 */
import { api } from '../lib/api'

/** Crea la cuenta e inicia sesión (el backend pone las cookies). */
export const register = ({ username, email, password }) =>
  api('/auth/register', { method: 'POST', body: { username, email, password } })

/** Inicia sesión con correo y contraseña. */
export const login = (email, password) =>
  api('/auth/login', { method: 'POST', body: { email, password } })

/** Cierra la sesión actual. */
export const logout = () => api('/auth/logout', { method: 'POST' })

/**
 * Usuario de la sesión actual.
 * @returns {Promise<{id: number, email: string|null, username?: string|null, steam_linked: boolean}>}
 */
export const me = () => api('/auth/me')

/**
 * Inicia la vinculación con Steam. Steam usa redirecciones (OpenID), no `fetch`.
 * Antes se llama a `me()` para renovar el token si venció, porque una
 * navegación del navegador no puede refrescarlo sola.
 */
export async function startSteamLink() {
  await me()
  window.location.href = '/auth/steam/link?next=/steam-link'
}
