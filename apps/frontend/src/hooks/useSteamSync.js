import { useState, useCallback } from 'react'
import { useApp } from './useApp'
import { startSteamLink as redirectToSteam } from '../services/authService'

/**
 * Inicia la vinculación real con Steam (redirección OpenID vía backend).
 * El resultado vuelve en la URL: `/steam-link?status=ok|cancelled|private|taken|error`.
 *
 * @returns {{
 *   steamStatus: string,
 *   isLinked: boolean,
 *   isLoading: boolean,
 *   startSteamLink: () => Promise<void>
 * }}
 */
export function useSteamSync() {
  const { steamStatus } = useApp()
  const [isLoading, setIsLoading] = useState(false)

  const startSteamLink = useCallback(async () => {
    setIsLoading(true)
    try {
      await redirectToSteam() // navega a Steam; la página se descarga
    } catch (err) {
      setIsLoading(false)
      throw err
    }
  }, [])

  return {
    steamStatus,
    isLinked: steamStatus === 'linked',
    isLoading,
    startSteamLink,
  }
}
