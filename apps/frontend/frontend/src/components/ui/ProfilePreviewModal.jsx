import ChamferButton from '../ui/ChamferButton'

/**
 * Modal con el resumen de compatibilidad de un jugador. Se cierra con la "✕", con el botón
 * o al hacer clic en el fondo.
 * @param {Object} props
 * @param {import('../../mocks/players.js').Player|null} props.player - Si es `null`, no se renderiza.
 * @param {function(): void} props.onClose
 * @returns {JSX.Element|null}
 */
export default function ProfilePreviewModal({ player, onClose }) {
  if (!player) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="bg-white border border-[var(--neutral-400)] max-w-md w-full p-6 shadow-xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute top-4 right-4 text-[var(--neutral-600)] hover:text-black cursor-pointer p-1"
        >
          ✕
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-[var(--purple-400)] flex items-center justify-center text-white font-bold">
            {player.name[0]}
          </div>
          <div>
            <h3 id="profile-modal-title" className="font-semibold text-lg text-[var(--purple-600)]">
              {player.name}
            </h3>
            <span className="text-xs text-[var(--success-500)] font-medium">
              {player.status}
            </span>
          </div>
        </div>

        <p className="text-sm text-[var(--neutral-600)] mb-4">
          Compatibilidad del {player.compatibility}% basada en tus bibliotecas de Steam
          compartidas y preferencias de juego.
        </p>

        <div className="pt-2">
          <ChamferButton variant="primary" onClick={onClose}>
            Entendido
          </ChamferButton>
        </div>
      </div>
    </div>
  )
}
