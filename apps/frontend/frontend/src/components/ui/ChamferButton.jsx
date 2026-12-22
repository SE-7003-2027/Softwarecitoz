import steamIcon from '../../assets/steam-icon.svg'

/**
 * Botón con esquinas recortadas. `steam` y `dark` muestran el icono de Steam si no se pasa `icon`;
 * `secondary` comparte el estilo de `primary`. Con `loading` reemplaza el contenido por `loadingText`
 * y se deshabilita.
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @param {'primary'|'secondary'|'outline'|'steam'|'dark'} [props.variant='primary']
 * @param {'button'|'submit'|'reset'} [props.type='button']
 * @param {boolean} [props.disabled=false]
 * @param {boolean} [props.loading=false]
 * @param {string} [props.loadingText='Redirigiendo a Steam...']
 * @param {boolean} [props.fullWidth=true]
 * @param {function(): void} [props.onClick]
 * @param {string} [props.className='']
 * @param {JSX.Element|null} [props.icon=null]
 * @returns {JSX.Element}
 */
export default function ChamferButton({
  children,
  variant = 'primary',
  type = 'button',
  disabled = false,
  loading = false,
  loadingText = 'Redirigiendo a Steam...',
  fullWidth = true,
  onClick,
  className = '',
  icon = null,
}) {
  const isOutline = variant === 'outline'
  const isSteam = variant === 'steam' || variant === 'dark'

  const effectiveIcon = isSteam && !icon ? (
    <img src={steamIcon} alt="" className="w-5 h-5 flex-shrink-0" />
  ) : (
    icon
  )

  const variantClass = loading
    ? 'variant-loading h-[48px]'
    : isOutline
    ? 'variant-outline h-[40px]'
    : isSteam
    ? 'variant-steam h-[52px]'
    : 'variant-primary h-[52px]'

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`chamfer-btn ${variantClass} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? (
        <span className="flex items-center justify-center gap-2.5 px-6 tracking-wide text-[14px] font-medium">
          <svg
            className="animate-spin w-4 h-4 text-white"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          {loadingText}
        </span>
      ) : isOutline || isSteam ? (
        <span className="btn-inner">
          {effectiveIcon}
          <span className="tracking-wide text-[14px] font-medium">{children}</span>
        </span>
      ) : (
        <span className="flex items-center justify-center gap-2 px-6 tracking-wide text-[15px] font-medium">
          {effectiveIcon}
          {children}
        </span>
      )}
    </button>
  )
}
