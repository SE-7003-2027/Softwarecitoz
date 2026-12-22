/**
 * @file Estado y lógica de filtrado/orden de la lista de jugadores sugeridos.
 */

/** @typedef {import('../mocks/players.js').Player} Player */
/** @typedef {import('../constants/filters.js').Filters} Filters */

import { useMemo, useState } from 'react'
import { CLEARED_FILTERS, DEFAULT_FILTERS } from '../constants/filters'

/**
 * Comparadores indexados por la clave de orden de `SORT_OPTIONS`.
 * @type {Record<string, function(Player, Player): number>}
 */
const SORTERS = {
  compatibility: (a, b) => b.compatibility - a.compatibility,
  hours: (a, b) => b.hours - a.hours,
  name: (a, b) => a.name.localeCompare(b.name),
}

/**
 * Evalúa si un jugador cumple todos los filtros activos.
 * @param {Player} player
 * @param {Filters} f
 * @returns {boolean}
 */
function matches(player, f) {
  if (f.game !== 'Todos' && !player.games.includes(f.game)) return false
  if (f.mode !== 'Todos' && player.mode !== f.mode) return false
  if (f.region !== 'Todas' && player.region !== f.region) return false
  if (f.language !== 'Cualquiera' && player.language !== f.language) return false
  if (player.compatibility < f.minComp) return false
  if (f.availableToday && !player.availableToday) return false
  return true
}

/**
 * Separa el borrador de filtros (formulario) de los filtros aplicados (al pulsar "Aplicar")
 * y expone la lista resultante ordenada. El filtrado es local; al integrar la API
 * es el punto donde se sustituye por una petición.
 * @param {Player[]} players
 * @returns {{
 *   draft: Filters,
 *   updateDraft: function(keyof Filters, *): void,
 *   apply: function(): void,
 *   reset: function(): void,
 *   sortBy: string,
 *   setSortBy: function(string): void,
 *   results: Player[]
 * }} `reset` restablece borrador y filtros aplicados a la vez.
 */
export function usePlayerFilters(players) {
  const [draft, setDraft] = useState(DEFAULT_FILTERS)
  const [applied, setApplied] = useState(DEFAULT_FILTERS)
  const [sortBy, setSortBy] = useState('compatibility')

  const updateDraft = (key, value) =>
    setDraft((prev) => ({ ...prev, [key]: value }))

  const apply = () => setApplied(draft)

  const reset = () => {
    setDraft(CLEARED_FILTERS)
    setApplied(CLEARED_FILTERS)
  }

  const results = useMemo(
    () => players.filter((p) => matches(p, applied)).sort(SORTERS[sortBy]),
    [players, applied, sortBy],
  )

  return { draft, updateDraft, apply, reset, sortBy, setSortBy, results }
}
