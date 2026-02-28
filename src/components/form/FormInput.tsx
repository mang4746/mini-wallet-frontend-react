import {
  forwardRef,
  useState,
  type ReactNode,
  type InputHTMLAttributes
} from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: ReactNode
  error?: string
  helperText?: string
  showPasswordToggle?: boolean
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      label,
      icon,
      error,
      helperText,
      className = '',
      type,
      showPasswordToggle = false,
      ...props
    },
    ref
  ) => {
    const [isVisiblePassword, setIsVisiblePassword] = useState(false)

    const isPassword = type === 'password'
    const inputType =
      showPasswordToggle && isPassword
        ? isVisiblePassword
          ? 'text'
          : 'password'
        : type

    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1 text-sm font-medium text-secondary">
            {label}
          </label>
        )}

        <label
          className={`
            input validator w-full
            flex items-center gap-2
            focus-within:ring-0
            focus-within:ring-offset-0
            focus-within:outline-none
            focus-within:border-primary
            transition-colors duration-200
            ${error ? 'input-error' : ''}
            ${className}
          `}
        >
          {icon && <span className="text-gray-400">{icon}</span>}

          <input
            type={inputType}
            className="w-full outline-none"
            {...props}
            ref={ref}
          />

          {showPasswordToggle && isPassword && (
            <button
              type="button"
              onClick={() => setIsVisiblePassword((prev) => !prev)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              tabIndex={-1}
            >
              {isVisiblePassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
            </button>
          )}
        </label>

        {error ? (
          <p className="text-error text-xs mt-1">{error}</p>
        ) : helperText ? (
          <p className="text-xs text-gray-400 mt-1">
            {helperText}
          </p>
        ) : null}
      </div>
    )
  }
)

FormInput.displayName = 'FormInput'

export default FormInput