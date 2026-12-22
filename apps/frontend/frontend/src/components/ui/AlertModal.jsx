import ChamferButton from './ChamferButton'

/**
 * Colores de acento y de título por variante.
 * @type {Record<'warning'|'error'|'info', {accent: string, titleColor: string}>}
 */
const VARIANT_THEME = {
  warning: {
    accent: 'var(--warning-500, #D97706)',
    titleColor: 'var(--warning-600, #B45309)',
  },
  error: {
    accent: 'var(--error-500, #B30000)',
    titleColor: 'var(--error-600, #8F0000)',
  },
  info: {
    accent: 'var(--purple-400, #4A1D7A)',
    titleColor: 'var(--purple-600, #160A2A)',
  },
}

/**
 * Diálogo modal de alerta con instrucciones opcionales. No renderiza nada si `isOpen` es `false`;
 * una variante desconocida usa el tema `error`. Un clic en el fondo invoca `onClose`.
 * @param {Object} props
 * @param {boolean} props.isOpen
 * @param {'warning'|'error'|'info'} [props.variant='error']
 * @param {import('react').ReactNode} props.title
 * @param {string} [props.subtitle]
 * @param {string} [props.instructionsTitle]
 * @param {string[]} [props.steps=[]] - Pasos mostrados como lista numerada.
 * @param {string} [props.primaryLabel='Aceptar']
 * @param {string} [props.secondaryLabel] - Si se omite, no se muestra la acción secundaria.
 * @param {function(): void} props.onPrimary
 * @param {function(): void} [props.onSecondary]
 * @param {function(): void} [props.onClose]
 * @returns {JSX.Element|null}
 */
export default function AlertModal({
  isOpen,
  variant = 'error',
  title,
  subtitle,
  instructionsTitle,
  steps = [],
  primaryLabel = 'Aceptar',
  secondaryLabel,
  onPrimary,
  onSecondary,
  onClose,
}) {
  if (!isOpen) return null

  const theme = VARIANT_THEME[variant] || VARIANT_THEME.error

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose()
      }}
    >
      <div className="relative w-full max-w-[660px] pl-[52px]">
        <div
          className="alert-modal-stripe absolute top-0 bottom-0 left-0 w-[94px] pointer-events-none z-10"
          style={{ backgroundColor: theme.accent }}
          aria-hidden="true"
        />

        <div
          className="alert-modal-corner absolute top-0 right-0 w-[34px] h-[34px] pointer-events-none z-10"
          style={{ backgroundColor: theme.accent }}
          aria-hidden="true"
        />

        <div className="alert-modal-body relative bg-white pt-10 pb-8 pl-[76px] pr-14 sm:pr-16">
          <div className="flex items-start justify-between gap-4">
            <h2
              className="font-['Audiowide'] text-[24px] sm:text-[28px] leading-[1.15]"
              style={{ color: theme.titleColor }}
            >
              {title}
            </h2>

            <svg viewBox="0 0 64 58" className="w-14 h-13 shrink-0 mt-1" aria-hidden="true">
              <path
                d="M28.5 3.5c1.5-2.6 5.5-2.6 7 0l26 45c1.5 2.6-.4 6-3.5 6H6c-3.1 0-5-3.4-3.5-6l26-45z"
                fill={theme.accent}
              />
              <rect x="29.5" y="18" width="5" height="17" rx="1" fill="#FFFFFF" />
              <circle cx="32" cy="42" r="3" fill="#FFFFFF" />
            </svg>
          </div>

          {subtitle && (
            <p className="font-['Audiowide'] text-[14px] sm:text-[15px] text-[var(--purple-600)] leading-snug mt-5">
              {subtitle}
            </p>
          )}

          {(instructionsTitle || steps.length > 0) && (
            <div className="mt-5">
              {instructionsTitle && (
                <p className="text-[13px] font-medium text-[var(--purple-600)] mb-2">
                  {instructionsTitle}
                </p>
              )}
              {steps.length > 0 && (
                <ol className="list-decimal list-inside space-y-1 text-[12px] text-[var(--purple-600)] font-medium">
                  {steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              )}
            </div>
          )}

          <div className="mt-7 flex flex-col items-center gap-3">
            <div className="w-full max-w-[340px]">
              <ChamferButton variant="primary" fullWidth onClick={onPrimary}>
                {primaryLabel}
              </ChamferButton>
            </div>

            {secondaryLabel && (
              <button
                type="button"
                onClick={onSecondary}
                className="text-[13px] font-medium text-[var(--purple-400)] hover:underline focus:outline-none cursor-pointer"
              >
                {secondaryLabel}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}