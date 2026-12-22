import { useState, useId } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Input from '../components/ui/Input'
import ChamferButton from '../components/ui/ChamferButton'
import PasswordChecklist from '../components/ui/PasswordChecklist'

/**
 * @typedef {Object} FieldState
 * @property {'default'|'error'|'warning'|'success'} status
 * @property {string} message
 */

/**
 * Pantalla de registro con validación por campo. Los errores de campo vacío o corto
 * solo se muestran tras el primer intento de envío. Un registro válido navega a `/steam-link`.
 * @returns {JSX.Element}
 */
export default function SignUp() {
  const navigate = useNavigate()
  const { register } = useApp()
  const usernameId = useId()
  const emailId = useId()
  const passwordId = useId()
  const confirmPasswordId = useId()

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)

  /** Nombres considerados ocupados (simulación local, sin consulta al backend). */
 // const reservedUsernames = ['admin', 'ocupado', 'laeminencia', 'taken', 'root']
 const [serverError, setServerError] = useState('')

  /** @returns {FieldState} Requiere al menos 3 caracteres y no figurar en `reservedUsernames`. */
  const getUsernameState = () => {
    if (!username.trim()) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Nombre de jugador requerido.' }
        : { status: 'default', message: '' }
    }
   // if (reservedUsernames.includes(username.trim().toLowerCase())) {
    //  return { status: 'error', message: 'Nombre ocupado.' }
    //}
    if (username.trim().length >= 3) {
      return { status: 'success', message: 'Nombre disponible.' }
    }
    return hasAttemptedSubmit
      ? { status: 'error', message: 'Mínimo 3 caracteres.' }
      : { status: 'default', message: '' }
  }

  /** @returns {FieldState} Valida solo el formato `algo@dominio.ext`. */
  const getEmailState = () => {
    if (!email) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Correo electrónico requerido.' }
        : { status: 'default', message: '' }
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (emailRegex.test(email)) {
      return { status: 'success', message: 'Formato de correo válido.' }
    }
    return { status: 'error', message: 'Formato de correo no válido.' }
  }

  /** Mismos requisitos que muestra `PasswordChecklist`. */
  const isPasswordValid =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[^A-Za-z0-9]/.test(password)

  /** @returns {FieldState} `warning` mientras no cumple todos los requisitos. */
  const getPasswordState = () => {
    if (!password) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Contraseña requerida.' }
        : { status: 'default', message: '' }
    }
    if (isPasswordValid) {
      return { status: 'success', message: '' }
    }
    return { status: 'warning', message: '' }
  }

  /** @returns {FieldState} Éxito solo si coincide con la contraseña y esta es válida. */
  const getConfirmPasswordState = () => {
    if (!confirmPassword) {
      return hasAttemptedSubmit
        ? { status: 'error', message: 'Debes repetir tu contraseña.' }
        : { status: 'default', message: '' }
    }
    if (confirmPassword === password && isPasswordValid) {
      return { status: 'success', message: '' }
    }
    return { status: 'error', message: 'Las contraseñas no coinciden.' }
  }

  const usernameState = getUsernameState()
  const emailState = getEmailState()
  const passwordState = getPasswordState()
  const confirmState = getConfirmPasswordState()

  /**
   * Registra al usuario solo si los cuatro campos están en estado `success`.
   * @param {import('react').FormEvent<HTMLFormElement>} e
   */
  const handleSubmit = async (e) => {
  e.preventDefault()
  setHasAttemptedSubmit(true)
  setServerError('')
  const canSubmit = usernameState.status === 'success' && emailState.status === 'success'
    && passwordState.status === 'success' && confirmState.status === 'success'
  if (!canSubmit) return
  try {
    await register({ username: username.trim(), email: email.trim(), password })
    navigate('/steam-link')
  } catch (err) {
    setServerError(err.status === 409 ? 'Ese correo ya está registrado.' : 'No se pudo crear la cuenta.')
  }
}

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="font-['Audiowide'] text-2xl sm:text-[24px] text-[var(--purple-600)] leading-tight">
          Crea tu cuenta
        </h2>
        <p className="text-[var(--neutral-600)] text-[15px] mt-1.5">
          Tu proximo equipo te espera.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id={usernameId}
          label="Nombre de jugador"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Ej: LaEminencia"
          status={usernameState.status}
          message={usernameState.message}
          autoComplete="username"
          required
        />

        <Input
          id={emailId}
          label="Correo electrónico"
          type="email"
          value={email}    
          onChange={(e) => {
            setEmail(e.target.value)
            if (serverError) setServerError('')
          }}      
          placeholder="tu@correo.com"
          status={emailState.status}
          message={serverError || emailState.message}
          autoComplete="email"
          required
        />

        <div>
          <Input
            id={passwordId}
            label="Contraseña"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            status={passwordState.status}
            autoComplete="new-password"
            required
          />
          <PasswordChecklist password={password} />
        </div>

        <Input
          id={confirmPasswordId}
          label="Repite tu contraseña"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="••••••••••••"
          status={confirmState.status}
          message={confirmState.message}
          autoComplete="new-password"
          required
        />

        <div className="pt-3">
          <ChamferButton variant="primary" type="submit">
            Crear cuenta
          </ChamferButton>
        </div>
      </form>

      <div className="mt-6 pt-4 flex items-center justify-between text-[13px] border-t border-[var(--neutral-400)]/40">
        <span className="text-[var(--neutral-600)]">¿Ya tienes una cuenta?</span>
        <Link
          to="/signin"
          className="text-[var(--purple-600)] font-medium hover:text-[var(--blue-400)] transition-colors"
        >
          Inicia sesión
        </Link>
      </div>
    </div>
  )
}
