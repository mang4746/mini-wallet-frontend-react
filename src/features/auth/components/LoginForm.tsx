import { FiUser, FiLock } from 'react-icons/fi'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormInput } from '../../../components'
import { loginSchema, type LoginFormData } from '../schemas'
import { Link } from 'react-router-dom'
import { loginService } from '../services/authService'

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema)
  })

  const onSubmit = async (data: LoginFormData) => {
    try {
      const response = await loginService(data)

      console.log('Login exitoso:', response)

      // 🔥 Aquí luego guardaremos token en AuthContext

    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        'Error al iniciar sesión'

      setError('root', { message })
    }
  }


  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-body">
      <div className="text-center">
        <h2 className="text-3xl font-medium">Iniciar sesión</h2>
      </div>

      <div className="mt-7 space-y-4">
        <FormInput
          placeholder="Nombre de usuario o correo"
          icon={<FiUser size={18} />}
          error={errors.user?.message}
          {...register('user')}
        />

        <FormInput
          type="password"
          placeholder="Contraseña"
          icon={<FiLock size={18} />}
          error={errors.password?.message}
          showPasswordToggle
          {...register('password')}
        />
      </div>

      <div className="mt-6">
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

      <div className="divider text-gray-400 mb-0">OR</div>
      <div className='text-center'>
        ¿No tienes una cuenta?
        <Link to="/register" className="btn btn-link ">Registrarse</Link>
      </div>
    </form>
  )
}