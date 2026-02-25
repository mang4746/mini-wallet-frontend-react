import { useState } from 'react'
import { FiUser, FiLock } from "react-icons/fi";

interface FormErrors {
  email?: string
  password?: string
}

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const newErrors: FormErrors = {}

    if (!email.trim()) {
      newErrors.email = 'El correo es obligatorio'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Formato de correo inválido'
    }

    if (!password.trim()) {
      newErrors.password = 'La contraseña es obligatoria'
    } else if (password.length < 6) {
      newErrors.password = 'Debe tener al menos 6 caracteres'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validate()) return

    setLoading(true)

    // Simulación
    setTimeout(() => {
      console.log('Formulario válido:', { email, password })
      setLoading(false)
    }, 1000)
  }

  return (
    <form onSubmit={handleSubmit} className="card-body">
      <div className="text-center">
        <h2 className="text-3xl font-medium">Iniciar sesión</h2>
      </div>

      <div className="mt-5 space-y-4">

        {/* EMAIL */}
        <div>
          <label
            className={`
              input validator 
              focus-within:ring-0
              focus-within:ring-offset-0
              focus-within:outline-none
              focus-within:border-primary
              transition-colors duration-200
              ${errors.email ? 'input-error' : ''}
            `}>
            <FiUser className="text-gray-400" />
            <input
              type="text"
              placeholder="Correo electrónico"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </label>

          {errors.email && (
            <p className="text-error text-xs mt-1">
              {errors.email}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div>
          <label className={`
              input validator
              focus-within:ring-0
              focus-within:ring-offset-0
              focus-within:outline-none
              focus-within:border-primary
              transition-colors duration-200
              ${errors.password ? 'input-error' : ''}
            `}>
            <FiLock className="text-gray-400" />
            <input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </label>

          {errors.password && (
            <p className="text-error text-xs mt-1">
              {errors.password}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={loading}
        >
          {loading ? 'Validando...' : 'Iniciar sesión'}
        </button>
      </div>
    </form>
  )
}