import { useState } from 'react'
import { NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useApp } from '../../context/AppContext'
import chaosLogo from '../../assets/chaos-logo.svg'

/**
 * Layout de la zona principal: barra de navegación, menú de usuario y pie.
 * Las pestañas "Mis juegos" y "Matches" faltan.
 * @param {Object} props
 * @param {import('react').ReactNode} props.children
 * @returns {JSX.Element}
 */
export default function MainLayout({ children }) {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  const isMisJuegos = location.search.includes('mis-juegos')
  const isMatches = location.search.includes('matches')
  const isDescubrir = location.pathname === '/descubrir' && !isMisJuegos && !isMatches

  /** Cierra la sesión en el contexto y redirige a signin. */
  const handleLogout = () => {
    logout()
    navigate('/signin')
  }

  return (
    <div className="relative w-full min-h-screen bg-[var(--blue-100,#D4DEFF)] text-[var(--purple-600)] flex flex-col">

      {/* Sin clip-path en el header para no recortar los menús desplegables. */}
      <header className="sticky top-0 z-50 w-full">

        <div className="hud-navbar-wrapper">
          <div className="hud-navbar-inner">

            <div className="hidden lg:block w-[80px] shrink-0" />

            <div className="px-6 lg:pr-10 lg:pl-4 flex items-center shrink-0 lg:border-r border-[var(--neutral-500)]">
              <NavLink to="/descubrir" className="flex items-center">
                <img src={chaosLogo} alt="CHAOS" className="h-7 w-auto select-none" />
              </NavLink>
            </div>

            <div className="hidden lg:flex nav-hud-bridge is-left">
              <div className="hud-ticks">
                <span />
                <span />
                <span />
              </div>
            </div>

            <nav className="hidden md:flex items-stretch shrink-0 ml-auto lg:ml-0">
              <NavLink
                to="/descubrir"
                className={`flex items-center px-6 text-[13px] font-medium tracking-wide border-l border-[var(--neutral-500)] transition-colors ${
                  isDescubrir
                    ? 'text-[var(--blue-400)] font-semibold bg-white/40'
                    : 'text-[var(--purple-600)] hover:text-[var(--blue-400)] hover:bg-white/25'
                }`}
              >
                Descubrir
              </NavLink>
              <NavLink
                to="/descubrir?tab=mis-juegos"
                className={`flex items-center px-6 text-[13px] font-medium tracking-wide border-l border-[var(--neutral-500)] transition-colors ${
                  isMisJuegos
                    ? 'text-[var(--blue-400)] font-semibold bg-white/40'
                    : 'text-[var(--purple-600)] hover:text-[var(--blue-400)] hover:bg-white/25'
                }`}
              >
                Mis juegos
              </NavLink>
              <NavLink
                to="/descubrir?tab=matches"
                className={`flex items-center px-6 text-[13px] font-medium tracking-wide border-x border-[var(--neutral-500)] transition-colors ${
                  isMatches
                    ? 'text-[var(--blue-400)] font-semibold bg-white/40'
                    : 'text-[var(--purple-600)] hover:text-[var(--blue-400)] hover:bg-white/25'
                }`}
              >
                Matches
              </NavLink>
            </nav>

            <div className="hidden lg:flex nav-hud-bridge is-right">
              <div className="hud-ticks">
                <span />
                <span />
                <span />
              </div>
            </div>

            <div className="px-6 lg:pl-10 lg:pr-4 flex items-center gap-4 shrink-0 ml-auto lg:ml-0 lg:border-l border-[var(--neutral-500)]">
              <button
                type="button"
                className="w-9 h-9 flex items-center justify-center text-[var(--purple-600)] hover:bg-[var(--neutral-400)] transition-colors cursor-pointer"
                aria-label="Notificaciones"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setIsUserMenuOpen((prev) => !prev)}
                className="flex items-center gap-2.5 p-1 hover:bg-[var(--neutral-400)]/60 transition-colors cursor-pointer select-none"
              >
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <svg className="w-8 h-8 text-[var(--purple-400)]" viewBox="0 0 32 32" fill="currentColor">
                    <polygon points="16,2 29,9 29,23 16,30 3,23 3,9" />
                  </svg>
                  <svg className="w-4 h-4 text-white absolute" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                </div>

                <div className="hidden sm:flex flex-col text-left leading-tight">
                  <span className="text-[13px] font-semibold text-[var(--purple-600)]">
                    {user?.username || 'Usuario_0'}
                  </span>
                  <span className="text-[10px] text-[var(--success-500)] font-mono font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--success-500)] inline-block" />
                    ONLINE
                  </span>
                </div>

                <svg
                  className={`w-4 h-4 text-[var(--neutral-600)] transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                </svg>
              </button>
            </div>

            <div className="hidden lg:block w-[80px] shrink-0" />
          </div>
        </div>

        {/* Fuera de la barra con clip-path. */}
        {isUserMenuOpen && (
          <div className="absolute right-6 lg:right-[96px] top-[76px] w-48 bg-white border border-[var(--neutral-500)] shadow-lg z-50 py-2">
            <div className="px-4 py-2 border-b border-[var(--neutral-400)]/60">
              <p className="text-[13px] font-semibold text-[var(--purple-600)] truncate">
                {user?.username || 'Usuario_0'}
              </p>
              <p className="text-[11px] text-[var(--neutral-600)] truncate">
                {user?.email || 'Sin correo asociado'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-[13px] text-[var(--error-400)] hover:bg-[var(--neutral-300)] transition-colors flex items-center gap-2 cursor-pointer font-medium"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              Cerrar sesión
            </button>
          </div>
        )}
      </header>

      <main className="w-full flex-1">
        {children}
      </main>

      <footer className="hud-footer-wrapper">
        <div className="hud-footer-inner text-[var(--neutral-400)] text-[12px]">
          <span className="font-['Audiowide'] text-white tracking-wider text-[14px]">
            CHAOS
          </span>
        </div>
      </footer>
    </div>
  )
}