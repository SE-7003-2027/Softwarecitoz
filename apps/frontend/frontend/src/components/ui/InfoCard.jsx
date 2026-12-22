import steamIcon from '../../assets/steam-icon.svg'

/**
 * Tarjeta informativa sobre qué importa Chaos desde Steam, con el botón de vinculación.
 * El botón se deshabilita mientras `isLoading` o `isLinked`.
 * @param {Object} props
 * @param {function(): void} props.onLinkSteam
 * @param {boolean} [props.isLinked=false]
 * @param {boolean} [props.isLoading=false]
 * @param {string} [props.className='']
 * @returns {JSX.Element}
 */
export default function InfoCard({
  onLinkSteam,
  isLinked = false,
  isLoading = false,
  className = '',
}) {
  const permissions = [
    {
      id: 'secure',
      title: 'Inicio de sesión seguro',
      description: 'Steam confirma tu identidad. Chaos nunca recibe tu contraseña.',
      icon: (
        <svg
          className="w-5 h-5 flex-shrink-0 text-[var(--success-400)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      id: 'import',
      title: 'Qué importamos',
      description: 'La biblioteca, tus juegos y horas jugadas se importan mediante la API de Steam.',
      icon: (
        <svg
          className="w-5 h-5 flex-shrink-0 text-[var(--success-400)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m16 6 4 14" />
          <path d="M12 6v14" />
          <path d="M8 8v12" />
          <path d="M4 4v16" />
        </svg>
      ),
    },
    {
      id: 'privacy',
      title: 'Perfil público',
      description: 'Tu perfil y tus detalles de juego deben ser públicos. Cámbialo en tu configuración de privacidad.',
      icon: (
        <svg
          className="w-5 h-5 flex-shrink-0 text-[var(--success-400)]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      ),
    },
  ]

  return (
    <div className={`chamfer-card w-full max-w-[455px] ${className}`}>
      <div className="card-inner p-7 sm:p-8 flex flex-col justify-between min-h-[485px]">
        <div>
          <h3 className="font-['Audiowide'] text-[20px] leading-tight text-white mb-6">
            Vincula tu cuenta.<br />
            Conserva el control.
          </h3>

          <div className="space-y-5">
            {permissions.map((item) => (
              <div key={item.id} className="flex items-start gap-3.5">
                <div className="flex items-center justify-center h-[21px] flex-shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-white text-[15px] font-medium leading-[21px]">
                    {item.title}
                  </h4>
                  <p className="text-[var(--neutral-400)] text-[12px] leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onLinkSteam}
            disabled={isLoading || isLinked}
            style={{
              clipPath:
                'polygon(14px 0, calc(100% - 14px) 0, 100% 10px, 100% calc(100% - 10px), calc(100% - 14px) 100%, 14px 100%, 0 calc(100% - 10px), 0 10px)',
            }}
            className="flex items-center justify-center gap-3 w-full sm:w-[260px] h-[44px] px-6 bg-[#0F202E] hover:bg-[#162C3E] active:scale-[0.99] text-white font-['Audiowide'] text-[13px] tracking-wide transition-all disabled:opacity-60 cursor-pointer"
          >
            <img
              src={steamIcon}
              alt=""
              className={`w-6 h-6 transition-transform ${isLinked ? 'rotate-12' : ''}`}
            />
            <span>
              {isLoading
                ? 'Redirigiendo...'
                : isLinked
                  ? 'Steam Vinculado'
                  : 'Vincular Steam'}
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}