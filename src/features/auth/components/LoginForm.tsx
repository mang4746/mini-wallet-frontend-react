import { FiUser, FiLock } from 'react-icons/fi'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormInput } from '../../../components'
import { loginSchema, type LoginFormData } from '../schemas'
import { Link } from 'react-router-dom'
import { loginService } from '../services/authService'
import type { ApiResponse } from '@/types/api'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Alert } from '@/components/ui'

export default function LoginForm() {

  /* Hooks */
  const navigate = useNavigate()
  const { login } = useAuth()

  /* Formulario */
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    /* clearErrors, */
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await loginService(data)

      if (!response.success || !response.data) {
        setError('root', { message: response.message })
        return
      }

      const token = response.data.token

      await login(token) // Guardar sesión
      navigate('/dashboard') // Redirigir

    } catch (error: any) {
      const apiError = error.response?.data as ApiResponse<null>

      setError('root', {
        message: apiError?.message || 'Error inesperado'
      })
    }
  }


  return (
    <>
      <form onSubmit={handleSubmit(onSubmit)} className="card-body">
        <div className="text-center flex flex-col items-center gap-1">
          <img
            src="/mini-wallet-icon.png"
            alt="Mini Wallet"
            className="w-14 h-14"
          />
          <h2 className="text-3xl font-medium">Iniciar sesión</h2>
        </div>

        <div className="mt-7 space-y-4">
          <FormInput
            placeholder="Email o nombre de usuario"
            icon={<FiUser size={18} />}
            error={errors.user?.message}
            {...register('user')}
          /* onChange={(e) => {
            register('user').onChange(e)
            clearErrors('root')
          }} */
          />

          <FormInput
            type="password"
            placeholder="Contraseña"
            icon={<FiLock size={18} />}
            error={errors.password?.message}
            showPasswordToggle
            {...register('password')}
          /* onChange={(e) => {
            register('password').onChange(e)
            clearErrors('root')
          }} */
          />

          {/* Mensaje de error del backend */}
          {errors.root && (
            <Alert variant="error">{errors.root.message}</Alert>
          )}
        </div>

        <div className="mt-4">
          <button
            type="submit"
            className="btn btn-primary btn-block"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="loading loading-spinner"></span>
                Validando
              </>
            ) : 'Iniciar sesión'}
          </button>
        </div>
      </form>

      <div className="divider text-gray-400 mb-0">OR</div>
      <div className='text-center'>
        ¿No tienes una cuenta?
        <Link to="/register" className="btn btn-link ">Registrarse</Link>
      </div>
    </>

  )
}