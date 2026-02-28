import { createContext, useContext, useState, type ReactNode } from "react"
import { GlobalAlert } from "@/components/ui"

type AlertOptions = {
  title: string
  subtitle: string
  icon?: ReactNode
  showAcceptButton?: boolean
  labelAcceptButton?: string
  labelRejectButton?: string
  onAccept?: () => void
  onReject?: () => void
}

type AlertContextType = {
  showAlert: (options: AlertOptions) => void
}

const AlertContext = createContext<AlertContextType | undefined>(undefined)

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alertOptions, setAlertOptions] = useState<AlertOptions | null>(null)

  const showAlert = (options: AlertOptions) => {
    setAlertOptions(options)
  }

  const closeAlert = () => {
    setAlertOptions(null)
  }

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}

      {alertOptions && (
        <GlobalAlert
          {...alertOptions}
          onClose={closeAlert}
        />
      )}
    </AlertContext.Provider>
  )
}

export const useAlertContext = () => {
  const context = useContext(AlertContext)
  if (!context) throw new Error("useAlertContext must be used inside AlertProvider")
  return context
}