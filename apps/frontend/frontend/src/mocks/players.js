/**
 * @file Datos simulados de jugadores sugeridos.
 * MOCK: reemplazar por la respuesta de la API de matches.
 */

/**
 * @typedef {Object} Player
 * @property {string} id
 * @property {string} name
 * @property {string} status - Texto de disponibilidad mostrado en la tarjeta.
 * @property {number} compatibility - Porcentaje 0-100.
 * @property {string[]} games
 * @property {string} mainGame
 * @property {string} mode
 * @property {string} region
 * @property {string} language
 * @property {number} hours - Horas jugadas en `mainGame`.
 * @property {string} hoursContext
 * @property {string} sharedGamesCount
 * @property {string} sharedGamesContext
 * @property {string} languageRegion
 * @property {string} languageContext
 * @property {string} schedule
 * @property {boolean} availableToday
 */

/** @type {Player[]} */
export const PLAYERS = [
  {
    id: 'vectorfox',
    name: 'VectorFox',
    status: 'Disponible esta noche',
    compatibility: 96,
    games: ['Fortnite', 'Don’t Starve Together', 'Helldivers 2'],
    mainGame: 'Fortnite',
    mode: 'Cooperativo',
    region: 'NA',
    language: 'Español',
    hours: 428,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '3 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 – 00:00',
    availableToday: true,
  },
  {
    id: 'lunabyte',
    name: 'LunaByte',
    status: 'Disponible esta noche',
    compatibility: 94,
    games: ['Fortnite', 'Don’t Starve Together', 'Helldivers 2'],
    mainGame: 'Fortnite',
    mode: 'Casual',
    region: 'NA',
    language: 'Español',
    hours: 356,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '3 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 – 00:00',
    availableToday: true,
  },
  {
    id: 'echopilot',
    name: 'EchoPilot',
    status: 'Disponible esta noche',
    compatibility: 91,
    games: ['Fortnite', 'Don’t Starve Together'],
    mainGame: 'Fortnite',
    mode: 'Casual',
    region: 'NA',
    language: 'Español',
    hours: 215,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '2 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 – 00:00',
    availableToday: true,
  },
  {
    id: 'kobalt',
    name: 'Kobalt',
    status: 'Disponible esta noche',
    compatibility: 89,
    games: ['Fortnite', 'Don’t Starve Together'],
    mainGame: 'Fortnite',
    mode: 'Competitivo',
    region: 'NA',
    language: 'Español',
    hours: 184,
    hoursContext: 'en Fortnite',
    sharedGamesCount: '2 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / NA',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 20:00 – 00:00',
    availableToday: true,
  },
  {
    id: 'aerostrike',
    name: 'AeroStrike',
    status: 'Disponible esta noche',
    compatibility: 85,
    games: ['Helldivers 2', 'Fortnite'],
    mainGame: 'Helldivers 2',
    mode: 'Cooperativo',
    region: 'EU',
    language: 'Inglés',
    hours: 310,
    hoursContext: 'en Helldivers 2',
    sharedGamesCount: '2 juegos',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'EN / EU',
    languageContext: 'voz - cooperativo',
    schedule: 'Horario: 18:00 – 22:00',
    availableToday: true,
  },
  {
    id: 'pixelnomad',
    name: 'PixelNomad',
    status: 'Desconectado hace 2h',
    compatibility: 78,
    games: ['Don’t Starve Together'],
    mainGame: 'Don’t Starve Together',
    mode: 'Casual',
    region: 'LATAM',
    language: 'Español',
    hours: 142,
    hoursContext: 'en Don’t Starve',
    sharedGamesCount: '1 juego',
    sharedGamesContext: 'en común contigo',
    languageRegion: 'ES / LATAM',
    languageContext: 'chat de texto',
    schedule: 'Horario: 22:00 – 01:00',
    availableToday: false,
  },
]
