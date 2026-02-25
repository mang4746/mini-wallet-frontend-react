import {
  forwardRef,
  type ReactNode,
  type InputHTMLAttributes
} from 'react'

interface FormInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode
  error?: string
  label?: string
  helperText?: string
}

const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  (
    {
      icon,
      error,
      label,
      helperText,
      className = '',
      ...props
    },
    ref
  ) => {
    return (
      <div className="w-full">
        {label && (
          <label className="block mb-1 text-sm font-medium">
            {label}
          </label>
        )}

        <label
          className={`
            input validator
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
            ref={ref}
            className="w-full bg-transparent outline-none"
            {...props}
          />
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