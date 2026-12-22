import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import Input from '../components/ui/Input'
import ChamferButton from '../components/ui/ChamferButton'
import { isValidEmail } from '../utils/validators'

const INITIAL_VALUES = {
  email: '',
  password: '',
}

/**
 * Validaciones locales mínimas; las credenciales las verifica el backend.
 */
function validateSignIn(values) {
  const errors = {}

  if (!values.email.trim() || !isValidEmail(values.email)) {
    errors.email = 'Correo o contraseña incorrectos'
  }

  if (!values.password) {
    errors.password = 'Correo o contraseña incorrectos'
  }

  return errors
}

/**
 * Pantalla de inicio de sesión con correo y contraseña.
 *
 * @returns {import('react').JSX.Element}
 */
export default function SignIn() {
  const navigate = useNavigate()
  const { login, error, clearError } = useAuth()

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
  } = useForm(INITIAL_VALUES, validateSignIn)

  /**
   * Inicia sesión contra el backend. Con Steam ya vinculada va a `/descubrir`;
   * si no, a `/steam-link`.
   */
  const onSubmit = async ({ email, password }) => {
    const me = await login({ email, password })

    if (!me) return

    navigate(me.steam_linked ? '/descubrir' : '/steam-link')
  }

  /** Actualiza un campo y limpia el error del servidor. */
  const onFieldChange = (field) => (e) => {
    clearError()
    handleChange(field, e.target.value)
  }

  const hasError = Boolean(errors.email || errors.password || error)

  return (
    <div className="w-full">
      {/* Encabezado de bienvenida */}
      <div className="mb-8">
        <h2 className="font-heading text-2xl text-(--purple-600) leading-tight">
          Vuelve a conectar con tu squad.
        </h2>
        <p className="text-(--neutral-600) text-[15px] mt-2">
          Inicia sesión para continuar tu exploración.
        </p>
      </div>

      {/* Formulario de acceso */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-6"
      >
        <Input
          id="signin-email"
          label="Correo electrónico"
          type="email"
          value={values.email}
          onChange={onFieldChange('email')}
          placeholder="tu@correo.com"
          status={hasError ? 'error' : 'default'}
          message={
            hasError
              ? errors.email || errors.password || error || 'Correo o contraseña incorrectos'
              : ''
          }
          autoComplete="email"
          required
        />

        <Input
          id="signin-password"
          label="Contraseña"
          type="password"
          value={values.password}
          onChange={onFieldChange('password')}
          placeholder="••••••••••••"
          status={hasError ? 'error' : 'default'}
          autoComplete="current-password"
          required
        />

        <div className="pt-2">
          <ChamferButton variant="primary" type="submit" fullWidth>
            Iniciar sesión
          </ChamferButton>
        </div>
      </form>

      {/* Enlace hacia registro */}
      <div className="mt-8 pt-4 flex items-center justify-between text-[13px] border-t border-(--neutral-400)/40">
        <span className="text-(--neutral-600)">¿Primera vez aquí?</span>
        <Link
          to="/signup"
          className="inline-flex items-center gap-1.5 text-(--purple-600) font-medium hover:text-(--blue-400) transition-colors"
        >
          Crear una cuenta
          <ArrowUpRight
            className="w-3.5 h-3.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  )
}
