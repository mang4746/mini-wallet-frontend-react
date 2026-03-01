import type { SelectOption } from '@/types'
import {
  forwardRef,
  type ReactNode,
  type SelectHTMLAttributes
} from 'react'

interface FormSelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  icon?: ReactNode
  error?: string
  helperText?: string
  options: SelectOption[]
  placeholder?: string
}

const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  (
    {
      label,
      icon,
      error,
      helperText,
      options,
      placeholder = 'Selecciona una opción',
      className = '',
      ...props
    },
    ref
  ) => {

    return (
      <div className="w-full">

        {label && (
          <label className="block mb-1 text-sm font-medium text-secondary">
            {label}
          </label>
        )}

        <label
          className={`
            select w-full
            flex items-center
            focus-within:ring-0
            focus-within:ring-offset-0
            focus-within:outline-none
            focus-within:border-primary
            transition-colors duration-200
            ${error ? 'select-error' : ''}
            ${className}
          `}
        >
          {icon && <span className="label text-gray-400">{icon}</span>}

          <select
            ref={ref}
            defaultValue=""
            {...props}
          >
            {placeholder && (
              <option disabled value="">
                {placeholder}
              </option>
            )}

            {options.map((option) => (
              <option
                className='hover:font-semibold active:text-base-content active:font-semibold active:bg-base-200'
                key={option.value}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </label>

        {/* <select
          ref={ref}
          className={`
              select w-full
              flex items-center
              focus-within:ring-0
              focus-within:ring-offset-0
              focus-within:outline-none
              focus-within:border-primary
              transition-colors duration-200
              ${error ? 'select-error' : ''}
              ${className}
            `}
          defaultValue=""
          {...props}
        >
          {placeholder && (
            <option disabled value="">
              {placeholder}
            </option>
          )}

          {options.map((option) => (
            <option
              className='hover:bg-gray-100 active:font-semibold active:text-gray-800'
              key={option.value}
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select> */}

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

FormSelect.displayName = 'FormSelect'

export default FormSelect