import { BiMessageAltError } from 'react-icons/bi'
import type { ReactNode } from 'react'

type AlertVariant = 'error' | 'info' | 'success' | 'warning'

interface AlertProps {
  variant?: AlertVariant
  message?: string
  icon?: ReactNode
  className?: string
  children?: ReactNode
}

const variantClasses: Record<AlertVariant, string> = {
  error: 'alert-error',
  info: 'alert-info',
  success: 'alert-success',
  warning: 'alert-warning'
}

export default function Alert({
  variant = 'info',
  message,
  icon,
  className,
  children
}: AlertProps) {
  return (
    <div
      role="alert"
      className={`alert alert-soft py-2 ${variantClasses[variant]} ${className ?? ''}`}
    >
      {icon ?? <BiMessageAltError size={18} />}

      <span className="font-medium">
        {message ?? children}
      </span>
    </div>
  )
}