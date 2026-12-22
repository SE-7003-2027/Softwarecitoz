/**
 * Lista de requisitos de contraseña: 8+ caracteres, una mayúscula, un número y un carácter especial.
 * Los colores de acierto/error solo aparecen tras escribir. Debe mantenerse alineada con
 * `isPasswordValid` de `SignUp`.
 * @param {Object} props
 * @param {string} [props.password='']
 * @returns {JSX.Element}
 */
export default function PasswordChecklist({ password = '' }) {
  const rules = [
    {
      id: 'length',
      label: 'Mínimo 8 caracteres',
      valid: password.length >= 8,
    },
    {
      id: 'uppercase',
      label: 'Una letra mayúscula',
      valid: /[A-Z]/.test(password),
    },
    {
      id: 'number',
      label: 'Un número',
      valid: /[0-9]/.test(password),
    },
    {
      id: 'special',
      label: 'Un carácter especial',
      valid: /[^A-Za-z0-9]/.test(password),
    },
  ]

  const hasTyped = password.length > 0

  return (
    <div className="mt-2 text-[12px] space-y-1.5 font-normal">
      <p className="text-[var(--neutral-500)] mb-1 font-medium">La contraseña debe contener:</p>
      <ul className="space-y-1">
        {rules.map((rule) => {
          const isPassed = rule.valid
          const colorClass = !hasTyped
            ? 'text-[var(--neutral-500)]'
            : isPassed
            ? 'text-[var(--success-500)]'
            : 'text-[var(--error-400)]'

          return (
            <li
              key={rule.id}
              className={`flex items-center gap-1.5 transition-colors duration-150 ${colorClass}`}
            >
              <span className="w-3.5 h-3.5 flex items-center justify-center flex-shrink-0">
                {isPassed ? (
                  <svg
                    className="w-3 h-3 text-[var(--success-500)]"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="2.5 8.5 6 12 13.5 3.5" />
                  </svg>
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                )}
              </span>
              <span>{rule.label}</span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
