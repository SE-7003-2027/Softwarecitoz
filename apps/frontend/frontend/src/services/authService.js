import { api } from '../lib/api'

export const register = ({ username, email, password }) =>
  api('/auth/register', { method: 'POST', body: { username, email, password } })

export const login = (email, password) =>
  api('/auth/login', { method: 'POST', body: { email, password } })

export const logout = () => api('/auth/logout', { method: 'POST' })

export const me = () => api('/auth/me')

// Steam usa redirecciones, no fetch. Antes llamamos a me() para renovar
// el token si venció, porque una navegación no puede refrescarlo sola.
export async function startSteamLink() {
  await me()
  window.location.href = '/auth/steam/link?next=/steam-link'
}