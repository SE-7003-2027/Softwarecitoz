/**
 * @file Opciones y valores por defecto de los filtros de la pantalla Descubrir.
 */

/**
 * @typedef {Object} Option
 * @property {string} value
 * @property {string} label
 */

/**
 * @typedef {Object} Filters
 * @property {string} game - Juego requerido; `'Todos'` desactiva el filtro.
 * @property {string} mode - Modo de juego; `'Todos'` desactiva el filtro.
 * @property {string} region - Región; `'Todas'` desactiva el filtro.
 * @property {string} language - Idioma; `'Cualquiera'` desactiva el filtro.
 * @property {string} schedule - Rango horario en texto libre. No interviene en el filtrado actual.
 * @property {number} minComp - Compatibilidad mínima (0-100).
 * @property {boolean} availableToday - Si es `true`, solo jugadores disponibles hoy.
 */

/** @type {Option[]} */
export const MODE_OPTIONS = [
  { value: 'Casual', label: 'Casual' },
  { value: 'Competitivo', label: 'Competitivo' },
  { value: 'Cooperativo', label: 'Cooperativo' },
  { value: 'Todos', label: 'Todos los modos' },
]

/** @type {Option[]} */
export const REGION_OPTIONS = [
  { value: 'NA', label: 'NA (Norteamérica)' },
  { value: 'EU', label: 'EU (Europa)' },
  { value: 'LATAM', label: 'LATAM' },
  { value: 'Todas', label: 'Todas las regiones' },
]

/** @type {Option[]} */
export const LANGUAGE_OPTIONS = [
  { value: 'Español', label: 'Español' },
  { value: 'Inglés', label: 'Inglés' },
  { value: 'Cualquiera', label: 'Cualquiera' },
]

/**
 * Los `value` coinciden con las claves de `SORTERS` en `usePlayerFilters`.
 * @type {Option[]}
 */
export const SORT_OPTIONS = [
  { value: 'compatibility', label: 'Mayor compatibilidad' },
  { value: 'hours', label: 'Más horas jugadas' },
  { value: 'name', label: 'Nombre (A - Z)' },
]

/**
 * Filtros con los que arranca la pantalla.
 * @type {Filters}
 */
export const DEFAULT_FILTERS = {
  game: 'Fortnite',
  mode: 'Casual',
  region: 'NA',
  language: 'Español',
  schedule: '22:00 - 00:00',
  minComp: 80,
  availableToday: false,
}

/**
 * Filtros de "Restablecer": no excluyen a ningún jugador.
 * @type {Filters}
 */
export const CLEARED_FILTERS = {
  game: 'Todos',
  mode: 'Todos',
  region: 'Todas',
  language: 'Cualquiera',
  schedule: '22:00 - 00:00',
  minComp: 0,
  availableToday: false,
}
