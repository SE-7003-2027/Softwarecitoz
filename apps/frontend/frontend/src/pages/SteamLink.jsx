import { useApp } from '../context/AppContext'
import InfoCard from '../components/ui/InfoCard'
import AlertModal from '../components/ui/AlertModal'
import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { startSteamLink } from '../services/authService'


/**
 * Contenido de `AlertModal` por resultado de la vinculación: `warning` (cancelada) y `error` (perfil privado).
 * @type {Record<'warning'|'error', Object>}
 */
const STEAM_ALERTS = {
  warning: {
    title: (
      <>
        Vinculación
        <br />
        cancelada
      </>
    ),
    subtitle: 'No completaste el inicio de sesión en Steam.',
    instructionsTitle: '¿Qué puedes hacer?',
    steps: [
      'Reintenta el inicio de sesión desde tu cuenta oficial de Steam.',
      'Asegúrate de autorizar el acceso de lectura a tu perfil público.',
    ],
    primaryLabel: 'Intentar de nuevo',
    secondaryLabel: '¿Omitir por ahora?',
  },
  error: {
    title: (
      <>
        No pudimos leer
        <br />
        tu biblioteca
      </>
    ),
    subtitle: 'Tu cuenta se vinculó, pero tu perfil o tus detalles de juego son privados.',
    instructionsTitle: 'Cómo hacerlos públicos',
    steps: [
      'En Steam ve a configuración > Cuenta > Configuración de privacidad.',
      'Pon «Perfil» y «Detalles del juego» en Público.',
      'Vuelve aquí y reintenta.',
    ],
    primaryLabel: 'Intentar de nuevo',
    secondaryLabel: '¿Omitir por ahora?',
  },
}

/**
 * Pantalla de vinculación con Steam. Permite omitir el paso y continuar a `/descubrir`.
 * @returns {JSX.Element}
 */

export default function SteamLink() {
  const navigate = useNavigate()
  const { skipSteam } = useApp()
  const [params] = useSearchParams()
  const status = params.get('status')
  const [isLoading, setIsLoading] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const modalState = dismissed ? null
    : (status === 'cancelled' || status === 'error' || status === 'taken') ? 'warning'
    : status === 'private' ? 'error'
    : null
  const isLinked = status === 'ok'
  const toastMessage = isLinked ? '¡Cuenta de Steam vinculada exitosamente con Chaos!' : ''

  useEffect(() => {
    if (!isLinked) return
    const t = setTimeout(() => navigate('/descubrir'), 1500)
    return () => clearTimeout(t)
  }, [isLinked, navigate])

  const handleLinkSteam = async () => {
    setIsLoading(true)
    try { await startSteamLink() } catch { setIsLoading(false) }
  }

  const handleRetryFromModal = () => { setDismissed(true); handleLinkSteam() }
  const handleSkip = () => { skipSteam(); navigate('/descubrir') }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="font-['Audiowide'] text-2xl sm:text-[24px] text-[var(--purple-600)] leading-tight">
          Tu universo Steam,
          <br />
          dentro de Chaos.
        </h2>
        <p className="text-[var(--neutral-600)] text-[15px] mt-2">
          Conecta tus juegos y horas para encontrar personas con las que sí encajas.
        </p>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 px-4 py-2.5 rounded bg-[var(--success-200)] border border-[var(--success-500)] text-[var(--success-600)] text-xs sm:text-sm font-medium flex items-center justify-between shadow-xs transition-all"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setToastMessage('')}
            className="text-[var(--success-600)] hover:opacity-70 ml-2 font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      <div className="w-full flex justify-center lg:justify-start">
        <InfoCard
          onLinkSteam={handleLinkSteam}
          isLinked={isLinked}
          isLoading={isLoading}
        />
      </div>

      <div className="mt-8 pt-4 text-[13px] text-[var(--neutral-600)] leading-relaxed border-t border-[var(--neutral-400)]/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <span>
          Si no tienes cuenta de Steam, puedes explorar nuestra sección de juegos de mesa.
        </span>
        <button
          type="button"
          onClick={handleSkip}
          className="text-[var(--purple-600)] font-semibold underline underline-offset-4 hover:text-[var(--blue-400)] transition-colors cursor-pointer flex-shrink-0"
        >
          ¿Omitir por ahora?
        </button>
      </div>

      <AlertModal
        isOpen={modalState !== null}
        variant={modalState || 'warning'}
        {...(modalState ? STEAM_ALERTS[modalState] : {})}
        onPrimary={handleRetryFromModal}
        onSecondary={handleSkip}
        onClose={() => setDismissed(true)}
      />
    </div>
  )
}