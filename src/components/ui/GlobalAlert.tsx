import { type ReactNode, useEffect, useRef, useState } from "react"

type Props = {
  title: string
  subtitle: string
  icon?: ReactNode
  showAcceptButton?: boolean
  labelAcceptButton?: string
  labelRejectButton?: string
  onAccept?: () => void
  onReject?: () => void
  onClose: () => void
}

const GlobalAlert = ({
  title,
  subtitle,
  icon,
  showAcceptButton = false,
  labelAcceptButton = 'Aceptar',
  labelRejectButton = 'Cerrar',
  onAccept,
  onReject,
  onClose
}: Props) => {

  const dialogRef = useRef<HTMLDialogElement>(null)

  const [isProcessingReject, setIsProcessingReject] = useState(false)
  const [isProcessingAccept, setIsProcessingAccept] = useState(false)

  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  const handleReject = async () => {
    if (isProcessingReject) return

    try {
      setIsProcessingReject(true)
      await onReject?.()
    } finally {
      setIsProcessingReject(false)
      onClose()
    }
  }

  const handleAccept = async () => {
    if (isProcessingAccept) return

    try {
      setIsProcessingAccept(true)
      await onAccept?.()
      onClose()
    } finally {
      setIsProcessingAccept(false)
    }
  }

  return (
    <dialog ref={dialogRef} className="modal">
      <div className="modal-box text-center max-w-sm">
        {icon && <div className="flex justify-center">{icon}</div>}

        <h3 className="font-semibold text-xl mt-2">{title}</h3>
        <p className="text-base-content/70">{subtitle}</p>

        <div className="modal-action justify-center">
          <button
            className="btn w-30"
            onClick={handleReject}
            disabled={isProcessingReject || isProcessingAccept}
          >
            {isProcessingReject ? (
              <>
                <span className="loading loading-spinner"></span>
                Procesando...
              </>
            ) : labelRejectButton}
          </button>

          {showAcceptButton && (
            <button
              className="btn btn-primary w-30"
              onClick={handleAccept}
              disabled={isProcessingAccept || isProcessingReject}
            >
              {isProcessingAccept ? (
                <>
                  <span className="loading loading-spinner"></span>
                  Procesando...
                </>
              ) : labelAcceptButton}
            </button>
          )}
        </div>
      </div>
    </dialog>
  )
}

export default GlobalAlert