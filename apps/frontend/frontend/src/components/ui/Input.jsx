import { useState } from 'react'

/**
 * Campo de texto con etiqueta, mensaje de estado y, en `type="password"`, botón para mostrar/ocultar.
 * @param {Object} props
 * @param {string} [props.label]
 * @param {string} props.id
 * @param {string} [props.type='text']
 * @param {string} props.value
 * @param {function(import('react').ChangeEvent<HTMLInputElement>): void} props.onChange - Recibe el evento.
 * @param {string} [props.placeholder]
 * @param {'default'|'error'|'warning'|'success'} [props.status='default'] - Define estilo e icono de éxito.
 * @param {string} [props.message=''] - Texto bajo el campo, coloreado según `status`.
 * @param {boolean} [props.required=false]
 * @param {string} [props.className='']
 * @param {string} [props.autoComplete]
 * @returns {JSX.Element}
 */
export default function Input({
  label,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  status = 'default',
  message = '',
  required = false,
  className = '',
  autoComplete,
}) {
  const [showPassword, setShowPassword] = useState(false)
  const isPasswordField = type === 'password'
  const computedType = isPasswordField && showPassword ? 'text' : type

  const stateClass = {
    default: 'state-default',
    error: 'state-error',
    warning: 'state-warning',
    success: 'state-success',
  }[status] || 'state-default'

  const messageClass = {
    error: 'msg-error',
    warning: 'msg-warning',
    success: 'msg-success',
  }[status] || ''

  const inputTextColorClass =
    status === 'error'
      ? 'text-error'
      : status === 'warning'
      ? 'text-warning'
      : 'text-[var(--purple-600)]'

  return (
    <div className={`input-container w-full ${className}`}>
      {label && (
        <label htmlFor={id} className="input-label">
          {label}
        </label>
      )}

      <div className={`input-box ${stateClass}`}>
        <input
          id={id}
          type={computedType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          autoComplete={autoComplete}
          className={inputTextColorClass}
        />

        <div className="flex items-center gap-1.5 ml-2">
          {status === 'success' && (
            <svg
              className="w-4 h-4 text-[var(--success-500)] flex-shrink-0"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 8.5 6.5 12 13 4" />
            </svg>
          )}

          {isPasswordField && (
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
              className="input-icon-btn"
            >
              {showPassword ? (
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              ) : (
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path d="M1.37 8.23C1.32 8.08 1.32 7.92 1.37 7.77C1.92 6.46 2.83 5.33 4.01 4.55C5.19 3.76 6.58 3.33 8 3.33C9.42 3.33 10.81 3.76 11.99 4.55C13.17 5.33 14.08 6.46 14.63 7.77C14.68 7.92 14.68 8.08 14.63 8.23C14.08 9.54 13.17 10.67 11.99 11.46C10.81 12.25 9.42 12.67 8 12.67C6.58 12.67 5.19 12.25 4.01 11.46C2.83 10.67 1.92 9.54 1.37 8.23ZM10 8a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {message && (
        <span className={`input-message ${messageClass}`}>{message}</span>
      )}
    </div>
  )
}
