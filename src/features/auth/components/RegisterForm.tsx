import { FiUser, FiLock, FiMail, FiCalendar } from 'react-icons/fi'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormInput } from '../../../components'
import { registerSchema, type RegisterFormData } from '../schemas'
import { Link } from 'react-router-dom'
import { registerService } from '../services/authService'
import type { ApiResponse } from '@/types/api'
import { BiMessageAltError } from "react-icons/bi";
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RegisterForm() {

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
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  })

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const response = await registerService(data)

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
        <div className="text-center">
          <h2 className="text-3xl font-medium">Registrarse</h2>
        </div>

        <div className="mt-7 space-y-4">
          <FormInput
            placeholder="Nombre"
            icon={<FiUser size={18} />}
            error={errors.firstName?.message}
            {...register('firstName')}
          />

          <FormInput
            placeholder="Apellido"
            icon={<FiUser size={18} />}
            error={errors.lastName?.message}
            {...register('lastName')}
          />

          <FormInput
            type="date"
            placeholder="Fecha de nacimiento"
            icon={<FiCalendar size={18} />}
            className='text-secondary'
            error={errors.birthDate?.message}
            {...register('birthDate')}
          />

          <FormInput
            placeholder="Email"
            icon={<FiMail size={18} />}
            error={errors.email?.message}
            {...register('email')}
          />

          <FormInput
            type="password"
            placeholder="Contraseña"
            icon={<FiLock size={18} />}
            error={errors.password?.message}
            showPasswordToggle
            {...register('password')}
          />

          <FormInput
            type="password"
            placeholder="Confirmar contraseña"
            icon={<FiLock size={18} />}
            error={errors.passwordConfirmation?.message}
            showPasswordToggle
            {...register('passwordConfirmation')}
          />

          {/* Mensaje de error del backend */}
          {errors.root && (
            <div role="alert" className="alert alert-error alert-soft py-1">
              <BiMessageAltError size={18} />
              <span className='font-medium'>{errors.root.message}</span>
            </div>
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
            ) : 'Registrarse'}
          </button>
        </div>
      </form>

      <div className="divider text-gray-400 mb-0">OR</div>
      <div className='text-center'>
        ¿Ya tienes una cuenta?
        <Link to="/login" className="btn btn-link ">Iniciar sesión</Link>
      </div>
    </>

  )
}