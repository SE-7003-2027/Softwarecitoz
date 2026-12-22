import ChamferButton from '../ui/ChamferButton'
import Select, { FIELD_CLASS } from '../ui/Select'
import {
  LANGUAGE_OPTIONS,
  MODE_OPTIONS,
  REGION_OPTIONS,
} from '../../constants/filters'

/** Clases compartidas por las etiquetas de los filtros. */
const LABEL_CLASS = 'text-[12px] font-semibold text-[var(--magenta-300)]'

/**
 * Panel lateral de filtros de Descubrir. Edita el borrador mediante `onChange`;
 * los filtros solo se aplican con `onApply`.
 * @param {Object} props
 * @param {import('../../constants/filters.js').Option[]} props.gameOptions
 * @param {import('../../constants/filters.js').Filters} props.filters - Borrador actual.
 * @param {function(keyof import('../../constants/filters.js').Filters, *): void} props.onChange
 * @param {function(): void} props.onApply
 * @param {function(): void} props.onReset
 * @returns {JSX.Element}
 */
export default function FiltersSidebar({ gameOptions, filters, onChange, onApply, onReset }) {
  return (
    <aside className="col-span-12 lg:col-span-3 pt-6 lg:px-6 pb-6 relative">
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-0 border-r border-[var(--neutral-500)]" />

      <div className="relative pt-[38px]">
        <div className="absolute top-0 left-0 filter-tab-chamfer w-[156px] h-[38px] px-5 flex items-center z-10">
          <span className="font-heading text-white text-[14px] tracking-wide">
            Filtros
          </span>
        </div>

        <div
          className="absolute top-0 left-0 w-[30px] h-[68px] bg-[var(--magenta-600)]"
          aria-hidden="true"
        />

        <div className="relative bg-white filter-body-chamfer p-5 pt-6 space-y-4 text-[13px]">
          <Select
            id="filter-game"
            label="Juego principal"
            value={filters.game}
            onChange={(v) => onChange('game', v)}
            options={gameOptions}
          />
          <Select
            id="filter-mode"
            label="Modo de juego"
            value={filters.mode}
            onChange={(v) => onChange('mode', v)}
            options={MODE_OPTIONS}
          />
          <Select
            id="filter-region"
            label="Región"
            value={filters.region}
            onChange={(v) => onChange('region', v)}
            options={REGION_OPTIONS}
          />
          <Select
            id="filter-language"
            label="Idioma"
            value={filters.language}
            onChange={(v) => onChange('language', v)}
            options={LANGUAGE_OPTIONS}
          />

          <div>
            <label htmlFor="filter-schedule" className={`block mb-1 ${LABEL_CLASS}`}>
              Horario
            </label>
            <input
              id="filter-schedule"
              type="text"
              value={filters.schedule}
              onChange={(e) => onChange('schedule', e.target.value)}
              placeholder="22:00 - 00:00"
              className={`${FIELD_CLASS} font-mono`}
            />
          </div>

          <div className="pt-2">
            <div className={`flex items-center justify-between mb-1.5 ${LABEL_CLASS}`}>
              <label htmlFor="filter-min-comp">Afinidad mínima</label>
              <span className="font-mono text-[var(--purple-400)] font-bold">
                {filters.minComp}%
              </span>
            </div>
            <input
              id="filter-min-comp"
              type="range"
              min="0"
              max="100"
              step="1"
              value={filters.minComp}
              onChange={(e) => onChange('minComp', Number(e.target.value))}
              className="custom-range-slider cursor-pointer"
            />
          </div>

          <div className="pt-2 flex items-center gap-2.5">
            <input
              type="checkbox"
              id="filter-available"
              checked={filters.availableToday}
              onChange={(e) => onChange('availableToday', e.target.checked)}
              className="w-4 h-4 rounded border-[var(--neutral-400)] text-[var(--purple-400)] focus:ring-0 cursor-pointer"
            />
            <label
              htmlFor="filter-available"
              className={`text-[13px] font-medium select-none cursor-pointer ${LABEL_CLASS}`}
            >
              Disponibles hoy
            </label>
          </div>

          <div className="pt-4 space-y-2.5 border-t border-[var(--neutral-400)]/40">
            <ChamferButton variant="primary" fullWidth onClick={onApply}>
              Aplicar filtros
            </ChamferButton>
            <button
              type="button"
              onClick={onReset}
              className="w-full text-center text-[12px] text-[var(--blue-400)] hover:underline font-medium cursor-pointer py-1"
            >
              Restablecer filtros
            </button>
          </div>
        </div>
      </div>
    </aside>
  )
}