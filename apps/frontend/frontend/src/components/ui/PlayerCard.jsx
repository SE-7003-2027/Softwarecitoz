import { useState } from 'react'
import ChamferButton from './ChamferButton'

/**
 * Tarjeta de un jugador sugerido. El botón "Ver perfil" cambia de `secondary` a `primary` al pasar el cursor.
 * @param {Object} props
 * @param {import('../../mocks/players.js').Player} props.player
 * @param {function(import('../../mocks/players.js').Player): void} props.onViewProfile
 * @returns {JSX.Element}
 */
export default function PlayerCard({ player, onViewProfile }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative w-full transition-transform duration-200 hover:-translate-y-0.5"
    >
      <div
        className="absolute top-0 right-0 w-[18px] h-[18px] bg-[var(--magenta-200)] group-hover:bg-[var(--purple-400)] transition-colors duration-200 pointer-events-none z-10"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
        aria-hidden="true"
      />

      <div
        className="absolute bottom-0 left-0 w-[18px] h-[18px] bg-[var(--magenta-200)] group-hover:bg-[var(--purple-400)] transition-colors duration-200 pointer-events-none z-10"
        style={{ clipPath: 'polygon(0 0, 0 100%, 100% 100%)' }}
        aria-hidden="true"
      />

      <div className="player-card-chamfer bg-[#F4F5F8] p-6 flex flex-col justify-between gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 48 48" className="w-12 h-12">
                <polygon
                  points="24,2 44,13 44,35 24,46 4,35 4,13"
                  fill="none"
                  stroke="var(--neutral-600)"
                  strokeWidth="1.5"
                />
                <circle cx="24" cy="19" r="5" fill="var(--neutral-600)" />
                <path
                  d="M14 35c0-5.5 4.5-9 10-9s10 3.5 10 9"
                  fill="var(--neutral-600)"
                />
              </svg>
            </div>

            <div>
              <h3 className="font-['Audiowide'] text-[20px] text-[var(--purple-600)] leading-tight">
                {player.name}
              </h3>
              <p className="text-[13px] font-medium text-[var(--purple-400)] mt-0.5 flex items-center gap-1.5">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[var(--purple-400)]" />
                {player.status}
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div className="font-mono text-[32px] font-normal text-[var(--purple-400)] leading-none">
              {player.compatibility}%
            </div>
            <div className="text-[12px] text-[var(--neutral-600)] mt-1">
              compatibilidad
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {player.games.map((game) => (
            <span
              key={game}
              className="px-3 py-1 bg-[var(--neutral-300)] border border-[var(--neutral-500)]/60 text-[12px] font-medium text-[var(--neutral-600)]"
            >
              {game}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 py-1">
          <div>
            <div className="font-mono text-[20px] text-[var(--purple-600)] leading-tight">
              {player.hours} h
            </div>
            <div className="text-[11px] text-[var(--neutral-600)] mt-0.5">
              {player.hoursContext}
            </div>
          </div>
          <div>
            <div className="font-mono text-[20px] text-[var(--purple-600)] leading-tight">
              {player.sharedGamesCount}
            </div>
            <div className="text-[11px] text-[var(--neutral-600)] mt-0.5">
              {player.sharedGamesContext}
            </div>
          </div>
          <div>
            <div className="font-mono text-[20px] text-[var(--purple-600)] leading-tight">
              {player.languageRegion}
            </div>
            <div className="text-[11px] text-[var(--neutral-600)] mt-0.5">
              {player.languageContext}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <span className="font-mono text-[13px] text-[var(--neutral-600)]">
            {player.schedule}
          </span>
          <div className="w-[155px]">
            <ChamferButton
              variant={isHovered ? 'primary' : 'secondary'}
              fullWidth
              onClick={() => onViewProfile(player)}
            >
              Ver perfil
            </ChamferButton>
          </div>
        </div>
      </div>
    </article>
  )
}