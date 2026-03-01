import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { exchangeSchema, type ExchangeFormData } from '../schemas/exchangeSchema'
import type { CurrencyExchangeType } from '../types'
import type { ApiResponse } from '@/types/api'
import { confirmExchangeService, createExchangeService, rejectExchangeService } from '../services/exchangeService'
import FormSelect from '@/components/form/FormSelect'
import type { WalletType } from '@/features/dashboard/types'
import { getWalletsService } from '@/features/dashboard/services'
import { FormInput } from '@/components'
import { FiDollarSign } from 'react-icons/fi'
import { Alert, LoadingScreen } from '@/components/ui'
import { GrMoney } from 'react-icons/gr'
import { useAlert } from '@/hooks'
import { IoAlertCircleOutline } from 'react-icons/io5'
import { MdOutlineCancel } from 'react-icons/md'
import ExchangeDetails from './ExchangeDetails'

interface Props {
  onSuccessExchange?: () => void
}

export default function ExchangeForm({ onSuccessExchange }: Props) {

  const { showAlert } = useAlert()

  // Wallets
  const [walletsOptionsOrigen, setWalletsOptionsOrigen] = useState<WalletType[]>([])
  const [walletsOptionsDestino, setWalletsOptionsDestino] = useState<WalletType[]>([])
  const [loadingWallets, setLoadingWallets] = useState(true)

  // Steps
  const [step, setStep] = useState<1 | 2>(1)
  const [previewData, setPreviewData] = useState<CurrencyExchangeType | null>(null)

  // Mensajes
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
    setError
  } = useForm<ExchangeFormData>({
    resolver: zodResolver(exchangeSchema)
  })


  useEffect(() => {
    const fetchWallets = async () => {
      try {
        const response = await getWalletsService()

        if (!response.success || !response.data) {
          setErrorMessage(response.message || 'Error al cargar las wallets')
          return
        }

        setWalletsOptionsOrigen(response.data)
        setWalletsOptionsDestino(response.data)
      } catch (err: any) {
        const apiError = err.response?.data as ApiResponse<null>
        setErrorMessage(apiError?.message || 'Error cargando wallets')
      } finally {
        setLoadingWallets(false)
      }
    }

    fetchWallets()
  }, [])

  const onSubmit = async (data: ExchangeFormData) => {
    try {

      const response = await createExchangeService({
        fromWallet: data.fromWallet,
        toWallet: data.toWallet,
        amount: data.amount
      })

      if (!response.success || !response.data) {
        setError('root', { message: response.message })
        return
      }

      setPreviewData(response.data)
      setStep(2)

    } catch (error: any) {
      const apiError = error.response?.data as ApiResponse<null>

      setError('root', {
        message: apiError?.message || 'Error inesperado'
      })
    }
  }

  const handleConfirm = async () => {
    if (!previewData) return

    try {
      showAlert({
        icon: <IoAlertCircleOutline size={60} />,
        title: "¿Confirmar intercambio?",
        subtitle: "Esta acción no se puede deshacer",
        showAcceptButton: true,
        onAccept: async () => {

          const response = await confirmExchangeService(previewData.id)
          if (!response.success) {
            setErrorMessage(response.message || 'Error al confirmar el intercambio')
            return
          }
          setSuccessMessage('Intercambio confirmado correctamente')
          setStep(1)
          setPreviewData(null)
          reset()

          // Manda señal para refrescar wallets
          onSuccessExchange?.()

          // SEGUNDO ALERT
          /* showAlert({
            icon: <IoCheckmarkCircleOutline size={60} className='text-success' />,
            title: "Intercambio confirmado",
            subtitle: "Tu operación se realizó correctamente",
          }) */
        },
      })
    } catch (error: any) {
      alert(error.response?.data?.message || 'Error inesperado')
    }
  }

  const handleReject = async () => {
    if (!previewData) return

    try {
      showAlert({
        icon: <MdOutlineCancel size={55} />,
        title: "¿Cancelar intercambio?",
        subtitle: "Esta acción no se puede deshacer",
        showAcceptButton: true,
        onAccept: async () => {

          await rejectExchangeService(previewData.id)
          setSuccessMessage('Intercambio cancelado correctamente')
          setStep(1)
          setPreviewData(null)
          reset()

        },
      })
    } catch (error: any) {
      alert(error.response?.data?.message || 'Error inesperado')
    }
  }

  if (loadingWallets) {
    return <LoadingScreen />
  }

  return (
    <>
      {/* Mensajes */}
      {errorMessage && (
        <Alert variant="error" closable onClose={() => setErrorMessage(null)}>{errorMessage}</Alert>
      )}
      {successMessage && (
        <Alert variant="success" closable onClose={() => setSuccessMessage(null)}>{successMessage}</Alert>
      )}

      {/* Tabs */}
      <div role="tablist" className="tabs tabs-border">
        <button
          role="tab"
          className={`tab font-semibold ${step === 1 ? "tab-active text-primary" : ""}`}
          disabled={!!previewData}
        >
          Intercambiar
        </button>

        <button
          role="tab"
          className={`tab font-semibold ${step === 2 ? "tab-active text-primary" : ""}`}
          disabled={!previewData}
        >
          Confirmar
        </button>
      </div>

      {/* Contenido de Tabs */}
      <div className="mt-6 relative overflow-hidden">
        {/* Paso 1 */}
        <div
          className={`transition-all duration-600 transform ${step === 1
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none absolute"
            }`}
        >
          {step === 1 && (
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <FormSelect
                  label="Moneda Origen"
                  options={walletsOptionsOrigen.map(wallet => ({
                    value: wallet.id,
                    label: `${wallet.currency.code} - ${wallet.currency.name}`
                  }))}
                  icon={<GrMoney size={18} />}
                  error={errors.fromWallet?.message}
                  {...register('fromWallet')}
                />

                <FormInput
                  type="number"
                  step="0.0001"
                  placeholder="Monto a intercambiar"
                  icon={<FiDollarSign size={18} />}
                  helperText="Ej: 123.0045"
                  error={errors.amount?.message}
                  {...register('amount', { valueAsNumber: true })}
                />

              </div>
              <div className="mt-5 space-y-5">
                <FormSelect
                  label="Moneda Destino"
                  options={walletsOptionsDestino.map(wallet => ({
                    value: wallet.id,
                    label: `${wallet.currency.code} - ${wallet.currency.name}`
                  }))}
                  icon={<GrMoney size={18} />}
                  error={errors.toWallet?.message}
                  {...register('toWallet')}
                />

                {errors.root && (
                  <Alert variant="error">{errors.root.message}</Alert>
                )}

                <div className="divider text-gray-400 my-2"></div>
                <div className='flex items-center gap-2'>
                  <button type='button' className='btn btn-link text-gray-800 no-underline' onClick={() => reset()}>
                    Limpiar
                  </button>
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="loading loading-spinner"></span>
                        Validando
                      </>
                    ) : 'Continuar'}
                  </button>
                </div>

              </div>
            </form>
          )}
        </div>

        {/* Paso 2 */}
        <div
          className={`transition-all duration-600 transform ${step === 2 && previewData
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-2 pointer-events-none absolute"
            }`}
        >
          {step === 2 && previewData && (
            <>
              <ExchangeDetails currencyExchange={previewData} previewMode />

              <div className="divider text-gray-400 my-2"></div>
              
              <div className="mt-4 flex gap-2">
                <button
                  className='btn btn-link no-underline text-error'
                  onClick={handleReject}
                >
                  Cancelar
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleConfirm}
                  disabled={false}
                >
                  {false ? (
                    <>
                      <span className="loading loading-spinner"></span> Validando
                    </>
                  ) : 'Confirmar'}
                </button>

              </div>
            </>
          )}
        </div>
      </div>

    </>
  )
}