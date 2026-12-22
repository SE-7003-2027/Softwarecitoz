import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { usePlayerFilters } from '../hooks/usePlayerFilters'
import { PLAYERS } from '../mocks/players'
import { SORT_OPTIONS } from '../constants/filters'
import PlayerCard from '../components/ui/PlayerCard'
import ChamferButton from '../components/ui/ChamferButton'
import FiltersSidebar from '../components/ui/FiltersSidebar'
import ProfilePreviewModal from '../components/ui/ProfilePreviewModal'

/**
 * Opciones del filtro de juego derivadas de `PLAYERS`, para que coincidan exactamente con los datos.
 * @type {import('../constants/filters.js').Option[]}
 */
const GAME_OPTIONS = [
  ...[...new Set(PLAYERS.flatMap((p) => p.games))].map((g) => ({ value: g, label: g })),
  { value: 'Todos', label: 'Todos los juegos' },
]

/**
 * Pantalla principal: lista de jugadores sugeridos con filtros, orden y vista previa de perfil.
 * @returns {JSX.Element}
 */
export default function Descubrir() {
  const { user } = useApp()
  const { draft, updateDraft, apply, reset, sortBy, setSortBy, results } =
    usePlayerFilters(PLAYERS)
  const [selectedProfile, setSelectedProfile] = useState(null)

  return (
    <div className="relative w-full min-h-[calc(100vh-72px)] bg-[var(--lavender-400)]">
      <div className="mx-6 sm:mx-12 lg:mx-[80px] lg:border-x border-[var(--neutral-500)]">
        <div className="w-full h-7 border-b border-[var(--neutral-500)]" />

        <section className="w-full p-6 border-b border-[var(--neutral-500)]">
          <div className="hero-banner-chamfer p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h1 className="font-heading text-2xl sm:text-[28px] text-[var(--purple-600)] leading-tight">
                Tu próximo squad está aquí.
              </h1>
              <p className="text-[14px] sm:text-[15px] text-[var(--neutral-600)] mt-1.5 font-medium">
                {user?.username || 'Usuario_0'}, encontramos jugadores que comparten tu forma de jugar.
              </p>
            </div>

            {/* MOCK: estas métricas vendrán del backend */}
            <div className="flex items-center gap-6 sm:gap-10 pt-4 lg:pt-0">
              <Stat value="128" label="juegos cargados" />
              <Stat value={String(PLAYERS.length)} label="perfiles sugeridos" />
              <Stat
                value={`${Math.max(...PLAYERS.map((p) => p.compatibility))}%`}
                label="mejor afinidad"
                accent
              />
            </div>
          </div>
        </section>

        <div className="grid grid-cols-12 gap-0">
          <FiltersSidebar
            gameOptions={GAME_OPTIONS}
            filters={draft}
            onChange={updateDraft}
            onApply={apply}
            onReset={reset}
          />

          <section className="col-span-12 lg:col-span-9 lg:pt-6 lg:pl-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--neutral-500)]">
              <h2 className="font-heading text-[18px] sm:text-[20px] text-[var(--purple-600)]">
                Perfiles sugeridos
              </h2>
              <div className="relative flex items-center">
                <select
                  aria-label="Ordenar por"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-transparent pr-6 py-1 text-[13px] font-semibold text-[var(--purple-600)] cursor-pointer outline-none"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
                <svg className="w-4 h-4 text-[var(--purple-600)] absolute right-0 pointer-events-none" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 border-l border-[var(--neutral-500)]">
                {results.map((player) => (
                  <div
                    key={player.id}
                    className="border-r border-b border-[var(--neutral-500)] p-5 bg-[var(--lavender-400)]"
                  >
                    <PlayerCard player={player} onViewProfile={setSelectedProfile} />
                  </div>
                ))}
                {results.length % 2 !== 0 && (
                  <div className="hidden md:block border-r border-b border-[var(--neutral-500)] bg-[var(--lavender-400)]" />
                )}
              </div>
            ) : (
              <EmptyResults onReset={reset} />
            )}
          </section>
        </div>
      </div>

      <ProfilePreviewModal
        player={selectedProfile}
        onClose={() => setSelectedProfile(null)}
      />
    </div>
  )
}

/**
 * Métrica numérica con etiqueta.
 * @param {Object} props
 * @param {string} props.value
 * @param {string} props.label
 * @param {boolean} [props.accent=false] - Resalta el valor en verde.
 * @returns {JSX.Element}
 */
function Stat({ value, label, accent = false }) {
  return (
    <div>
      <div className={`font-mono text-2xl sm:text-3xl font-semibold leading-none ${accent ? 'text-[var(--success-500)]' : 'text-[var(--purple-600)]'}`}>
        {value}
      </div>
      <div className="text-[11px] sm:text-[12px] text-[var(--neutral-600)] mt-1 font-medium">
        {label}
      </div>
    </div>
  )
}

/**
 * Estado vacío cuando ningún jugador cumple los filtros.
 * @param {Object} props
 * @param {function(): void} props.onReset - Restablece los filtros.
 * @returns {JSX.Element}
 */
function EmptyResults({ onReset }) {
  return (
    <div className="bg-white p-12 text-center mt-4">
      <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-[var(--neutral-300)] flex items-center justify-center text-[var(--neutral-600)]">
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </div>
      <h3 className="font-heading text-[18px] text-[var(--purple-600)]">
        No encontramos perfiles con estos filtros
      </h3>
      <p className="text-[13px] text-[var(--neutral-600)] mt-1.5 max-w-[360px] mx-auto">
        Prueba relajando la afinidad mínima o seleccionando «Todos los juegos».
      </p>
      <div className="mt-5 w-[180px] mx-auto">
        <ChamferButton variant="primary" fullWidth onClick={onReset}>
          Restablecer filtros
        </ChamferButton>
      </div>
    </div>
  )
}
