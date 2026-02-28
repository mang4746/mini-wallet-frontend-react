import { BiMessageAltError, BiX } from 'react-icons/bi'
import { useState, type ReactNode } from 'react'

type AlertVariant = 'error' | 'info' | 'success' | 'warning'

interface AlertProps {
  variant?: AlertVariant
  message?: string
  icon?: ReactNode
  className?: string
  children?: ReactNode
  closable?: boolean
  onClose?: () => void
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
  children,
  closable = false,
  onClose
}: AlertProps) {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  const handleClose = () => {
    setVisible(false)
    onClose?.()
  }

  return (
    <div
      role="alert"
      className={`alert alert-soft py-2 flex justify-between items-center ${variantClasses[variant]} ${className ?? ''}`}
    >
      <div className="flex items-center gap-2">
        {icon ?? <BiMessageAltError size={18} />}
        <span className="font-medium mt-5">
          {message ?? children}
        </span>
      </div>

      {closable && (
        <button
          onClick={handleClose}
          className="btn btn-link no-underline text-secondary btn-xs"
        >
          <BiX size={16} />
        </button>
      )}
    </div>
  )
}