import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Input from '../components/ui/Input'
import ChamferButton from '../components/ui/ChamferButton'
import arrowUpRight from '../assets/arrow-up-right.svg'

/**
 * Pantalla de inicio de sesión con correo y contraseña. Tras un acceso válido navega a `/steam-link`.
 * @returns {JSX.Element}
 */
export default function SignIn() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [hasError, setHasError] = useState(false)

  /**
   * Valida las credenciales y, si son válidas, inicia sesión.
   * MOCK: la validación es local (correo con `@`, contraseña de 6+ caracteres,
   * `ejemplo@gmail.com` rechazado) hasta integrar la autenticación con el backend.
   * @param {import('react').FormEvent<HTMLFormElement>} e
   */
 const handleSubmit = async (e) => {
  e.preventDefault()
  if (!email.trim() || !password) { setHasError(true); return }
  try {
    const me = await login(email.trim(), password)
    setHasError(false)
    navigate(me.steam_linked ? '/descubrir' : '/steam-link')
  } catch {
    setHasError(true)
  }
}

  /** Actualiza el correo y limpia el error de credenciales. */
  const handleEmailChange = (e) => {
    setEmail(e.target.value)
    if (hasError) setHasError(false)
  }

  /** Actualiza la contraseña y limpia el error de credenciales. */
  const handlePasswordChange = (e) => {
    setPassword(e.target.value)
    if (hasError) setHasError(false)
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="font-['Audiowide'] text-2xl sm:text-[24px] text-[var(--purple-600)] leading-tight">
          Vuelve a conectar con tu squad.
        </h2>
        <p className="text-[var(--neutral-600)] text-[15px] mt-2">
          Inicia sesión para continuar tu exploración.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <Input
          id="signin-email"
          label="Correo electrónico"
          type="email"
          value={email}
          onChange={handleEmailChange}
          placeholder="tu@correo.com"
          status={hasError ? 'error' : 'default'}
          message={hasError ? 'Correo o contraseña incorrectos' : ''}
          autoComplete="email"
          required
        />

        <Input
          id="signin-password"
          label="Contraseña"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="••••••••••••"
          status={hasError ? 'error' : 'default'}
          autoComplete="current-password"
          required
        />

        <div className="pt-2">
          <ChamferButton variant="primary" type="submit">
            Iniciar sesión
          </ChamferButton>
        </div>
      </form>

      <div className="mt-8 pt-4 flex items-center justify-between text-[13px] border-t border-[var(--neutral-400)]/40">
        <span className="text-[var(--neutral-600)]">¿Primera vez aquí?</span>
        <Link
          to="/signup"
          className="inline-flex items-center gap-1.5 text-[var(--purple-600)] font-medium hover:text-[var(--blue-400)] transition-colors"
        >
          Crear una cuenta
          <img src={arrowUpRight} alt="" className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  )
}
