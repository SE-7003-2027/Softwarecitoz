import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useSteamSync } from '../hooks/useSteamSync'
import InfoCard from '../components/ui/InfoCard'
import AlertModal from '../components/ui/AlertModal'

/**
 * Contenido de la alerta modal por resultado de la vinculación:
 * `warning` (cancelada por el usuario) y `error` (perfil o juegos privados).
 *
 * @type {Record<'warning'|'error', {
 *   title: import('react').ReactNode,
 *   subtitle: string,
 *   instructionsTitle: string,
 *   steps: string[],
 *   primaryLabel: string
 * }>}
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
  },
}

/**
 * Pantalla de vinculación con Steam.
 * Gestiona el flujo de autorización, muestra alertas de error o cancelación
 * y redirige a `/descubrir` al completar la vinculación.
 *
 * @example
 * <Route path="/steam-link" element={<SteamLink />} />
 *
 * @returns {import('react').JSX.Element}
 */
export default function SteamLink() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const { isLinked, isLoading, startSteamLink } = useSteamSync()

  // Resultado que deja el backend al volver de Steam: ?status=...
  const status = searchParams.get('status')
  const [dismissed, setDismissed] = useState(false)

  const modalState = dismissed
    ? null
    : status === 'cancelled' || status === 'error' || status === 'taken'
      ? 'warning'
      : status === 'private'
        ? 'error'
        : null

  const justLinked = status === 'ok'
  const toastMessage = justLinked
    ? '¡Cuenta de Steam vinculada exitosamente con Chaos!'
    : ''

  // Vinculación correcta: muestra el aviso y pasa a /descubrir.
  useEffect(() => {
    if (!justLinked) return
    const timer = setTimeout(() => navigate('/descubrir'), 1500)
    return () => clearTimeout(timer)
  }, [justLinked, navigate])

  /** Redirige a Steam (si falla la comprobación de sesión, no hace nada más). */
  const handleLinkSteam = async () => {
    try {
      await startSteamLink()
    } catch {
      // La sesión venció del todo: el usuario debe volver a iniciar sesión.
      navigate('/signin')
    }
  }

  /** Cierra la alerta y reintenta la vinculación. */
  const handleRetryFromModal = () => {
    setDismissed(true)
    handleLinkSteam()
  }

  /** Cierra la alerta; si Steam ya quedó vinculada (perfil privado) continúa. */
  const handleCloseModal = () => {
    setDismissed(true)
    if (isLinked) navigate('/descubrir')
  }

  return (
    <div className="w-full">
      {/* Encabezado */}
      <div className="mb-6">
        <h2 className="font-heading text-2xl text-(--purple-600) leading-tight">
          Tu universo Steam,
          <br />
          dentro de Chaos.
        </h2>
        <p className="text-(--neutral-600) text-[15px] mt-2">
          Conecta tus juegos y horas para encontrar personas con las que sí encajas.
        </p>
      </div>

      {/* Notificación de vinculación exitosa */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mb-4 px-4 py-2.5 rounded bg-(--success-200) border border-(--success-500) text-(--success-600) text-xs sm:text-sm font-medium flex items-center justify-between shadow-xs transition-all"
        >
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Tarjeta y acción obligatoria de vinculación */}
      <div className="w-full flex justify-center lg:justify-start">
        <InfoCard
          onLinkSteam={handleLinkSteam}
          isLinked={isLinked}
          isLoading={isLoading}
        />
      </div>

      {/* Modal ante cancelación o perfil privado */}
      <AlertModal
        isOpen={modalState !== null}
        variant={modalState || 'warning'}
        {...(modalState ? STEAM_ALERTS[modalState] : {})}
        onPrimary={handleRetryFromModal}
        onClose={handleCloseModal}
      />
    </div>
  )
}