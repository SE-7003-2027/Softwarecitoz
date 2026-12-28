/**
 * @file Cliente HTTP único hacia el backend (FastAPI).
 *
 * - Envía siempre la cookie de sesión (`credentials: 'include'`).
 * - Convierte los errores del backend (`{ detail, error_code }`) en `ApiError`.
 * - Si el backend responde 401, intenta renovar la sesión con `POST /auth/refresh`
 *   y repite la petición una sola vez.
 *
 * Las rutas son relativas (`/auth/...`): en desarrollo el proxy de Vite las
 * reenvía a `http://localhost:8000` (ver `vite.config.js`).
 */

export class ApiError extends Error {
  /**
   * @param {number} status - Código HTTP (0 si no hubo respuesta).
   * @param {string} detail - Mensaje legible.
   * @param {string} [errorCode] - Código interno del backend.
   */
  constructor(status, detail, errorCode) {
    super(detail)
    this.name = 'ApiError'
    this.status = status
    this.errorCode = errorCode
  }
}

/** Rutas donde un 401 significa "credenciales malas", no "sesión vencida". */
const NO_REFRESH_PATHS = ['/auth/login', '/auth/register', '/auth/refresh']

const send = (path, { method = 'GET', body } = {}) =>
  fetch(path, {
    method,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

/**
 * Hace una petición al backend y devuelve el JSON de la respuesta.
 *
 * @param {string} path - Ruta del backend, p. ej. `/auth/me`.
 * @param {{method?: string, body?: unknown}} [options]
 * @returns {Promise<any>}
 * @throws {ApiError}
 */
export async function api(path, options) {
  let res
  try {
    res = await send(path, options)
    if (res.status === 401 && !NO_REFRESH_PATHS.includes(path)) {
      const refreshed = await send('/auth/refresh', { method: 'POST' })
      if (refreshed.ok) res = await send(path, options)
    }
  } catch {
    throw new ApiError(0, 'No se pudo conectar con el servidor.')
  }

  const data = await res.json().catch(() => null)

  if (!res.ok) {
    throw new ApiError(
      res.status,
      typeof data?.detail === 'string' ? data.detail : 'Error inesperado',
      data?.error_code ?? data?.error,
    )
  }
  return data
}
