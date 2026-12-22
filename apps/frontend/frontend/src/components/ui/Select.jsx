/** Clases base compartidas por los campos de formulario de los filtros. */
const FIELD_CLASS =
  'w-full h-10 px-3 bg-[var(--neutral-300)] border border-[var(--neutral-400)] text-[var(--magenta-400)] text-[13px] rounded-xs outline-none focus:border-[var(--blue-400)]'

/**
 * Lista desplegable etiquetada.
 * @param {Object} props
 * @param {string} props.id - Enlaza `label` con el `select`.
 * @param {string} props.label
 * @param {string} props.value
 * @param {function(string): void} props.onChange - Recibe el valor seleccionado, no el evento.
 * @param {import('../../constants/filters.js').Option[]} props.options
 * @returns {JSX.Element}
 */
export default function Select({ id, label, value, onChange, options }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[12px] font-semibold text-[var(--magenta-300)] mb-1"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`${FIELD_CLASS} font-medium cursor-pointer`}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export { FIELD_CLASS }
