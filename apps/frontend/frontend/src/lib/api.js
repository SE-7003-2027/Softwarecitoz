export class ApiError extends Error {
  constructor(status, detail, errorCode) {
    super(detail)
    this.status = status
    this.errorCode = errorCode
  }
}

const send = (path, { method = 'GET', body } = {}) =>
  fetch(path, {
    method,
    credentials: 'include',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  })

export async function api(path, options) {
  let res = await send(path, options)
  if (res.status === 401 && path !== '/auth/refresh' && path !== '/auth/login') {
    const refreshed = await send('/auth/refresh', { method: 'POST' })
    if (refreshed.ok) res = await send(path, options)
  }
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    throw new ApiError(res.status, data?.detail ?? 'Error inesperado', data?.error_code ?? data?.error)
  }
  return data
}