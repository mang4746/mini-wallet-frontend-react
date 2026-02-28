import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { exchangeSchema, type ExchangeFormData } from '../schemas/exchangeSchema'
import type { ExchangePreviewResponse } from '../types'
import type { ApiResponse } from '@/types/api'
import { confirmExchangeService, createExchangeService, rejectExchangeService } from '../services/exchangeService'
import FormSelect from '@/components/form/FormSelect'
import type { WalletType } from '@/features/dashboard/types'
import { getWalletsService } from '@/features/dashboard/services'
import { FormInput } from '@/components'
import { FiDollarSign } from 'react-icons/fi'
import { Alert, LoadingScreen } from '@/components/ui'
import { GrMoney } from 'react-icons/gr'
import { formatDateES, formatFixedNoRound, formatMaxDecimalsNoRound } from '@/utils'

export default function ExchangeForm() {

  const [walletsOptionsOrigen, setWalletsOptionsOrigen] = useState<WalletType[]>([])
  const [walletsOptionsDestino, setWalletsOptionsDestino] = useState<WalletType[]>([])
  const [loadingWallets, setLoadingWallets] = useState(true)
  const [errorWallets, setErrorWallets] = useState<string | null>(null)

  const [step, setStep] = useState<1 | 2>(1)
  const [previewData, setPreviewData] = useState<ExchangePreviewResponse | null>(null)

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
          setErrorWallets(response.message || 'Error al cargar las wallets')
          return
        }

        setWalletsOptionsOrigen(response.data)
        setWalletsOptionsDestino(response.data)
      } catch (err: any) {
        const apiError = err.response?.data as ApiResponse<null>
        setErrorWallets(apiError?.message || 'Error cargando wallets')
      } finally {
        setLoadingWallets(false)
      }
    }

    fetchWallets()
  }, [])

  const onSubmit = async (data: ExchangeFormData) => {
    try {

      console.log(data)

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
      const response = await confirmExchangeService(previewData.id)

      if (!response.success) {
        alert(response.message)
        return
      }

      alert('Exchange confirmado correctamente ✅')
      setStep(1)
      setPreviewData(null)

    } catch (error: any) {
      alert(error.response?.data?.message || 'Error inesperado')
    }
  }

  const handleReject = async () => {
    if (!previewData) return

    try {
      await rejectExchangeService(previewData.id)

      setStep(1)
      setPreviewData(null)

    } catch (error: any) {
      alert(error.response?.data?.message || 'Error inesperado')
    }
  }

  /* if (loadingWallets) {
    return <LoadingScreen />
  } */

  return (
    <>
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
              <div className="grid grid-cols-12 gap-4 mb-5">
                <div className="col-span-12 md:col-span-6">
                  <div className='card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-300 rounded-lg p-2'>
                    <div className='text-base font-medium text-accent mb-2'>Estás enviando</div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className='flex items-center gap-1 text-base-content text-xl'><FiDollarSign size={18} /> {formatFixedNoRound(previewData.amount_from, previewData.from_wallet.currency.precision)}</div>
                        <div className='font-semibold text-secondary text-sm'>{previewData.from_wallet.currency.code} - {previewData.from_wallet.currency.name}</div>
                      </div>
                      <span className="badge rounded-full text-secondary">{previewData.from_wallet.currency.currency_type}</span>
                    </div>
                  </div>
                </div>
                <div className="col-span-12 md:col-span-6">
                  <div className='card bg-base-100 shadow-md hover:shadow-xl transition-all duration-300 border border-base-300 rounded-lg p-2'>
                    <div className='text-base font-medium text-accent mb-2'>Estás recibiendo</div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className='flex items-center gap-1 text-base-content text-xl'><FiDollarSign size={18} /> {formatFixedNoRound(previewData.amount_to, previewData.to_wallet.currency.precision)}</div>
                        <div className='font-semibold text-secondary text-sm'>{previewData.to_wallet.currency.code} - {previewData.to_wallet.currency.name}</div>
                      </div>
                      <span className="badge rounded-full text-secondary">{previewData.to_wallet.currency.currency_type}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="badge badge-soft badge-warning w-full h-full p-2">
                <div className="flex w-full">
                  <div className="grid grow place-items-center text-secondary">
                    <div>Tasa de cambio</div>
                    <div className='font-semibold'>1 {previewData.from_wallet.currency.code} ≈ {formatMaxDecimalsNoRound(previewData.rate, 10)} {previewData.to_wallet.currency.code}</div>
                  </div>
                  <div className="divider divider-horizontal"></div>
                  <div className="grid grow place-items-center text-secondary">
                    <div>Fecha de Intercambio</div>
                    <div className='font-semibold'>
                      {formatDateES(previewData.created_at)}
                    </div>
                  </div>
                </div>
              </div>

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
                      <span className="loading loading-spinner"></span>
                      Validando
                    </>
                  ) : 'Confirmar'}
                </button>

              </div>
            </>
          )}
        </div>
      </div>

      {/* <br />

      <div className="card bg-base-100 shadow-md p-6 max-w-md mx-auto">

        {step === 1 && (
          
        )}

        {step === 2 && previewData && (
          
        )}

      </div> */}

    </>
  )
}