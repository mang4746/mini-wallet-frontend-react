import { useEffect, useState } from 'react'
import { getWalletsService } from '../services/walletService'
import type { WalletType } from '../types'
import WalletCard from './WalletCard'
import type { ApiResponse } from '@/types/api'
import { Alert, LoadingScreen } from '@/components/ui'

interface Props {
  onlyTwoColumn?: true
  refreshKey?: number
}

export default function WalletList({ onlyTwoColumn, refreshKey }: Props) {
  const [wallets, setWallets] = useState<WalletType[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchWallets = async () => {
      try {
        const response = await getWalletsService()

        if (!response.success || !response.data) {
          setError(response.message || 'Error al cargar las wallets')
          return
        }

        setWallets(response.data)
      } catch (err: any) {
        const apiError = err.response?.data as ApiResponse<null>
        setError(apiError?.message || 'Error cargando wallets')
      } finally {
        setLoading(false)
      }
    }

    fetchWallets()
  }, [refreshKey])

  if (loading)
    return <LoadingScreen />

  if (error)
    return <Alert variant="error" className='mt-6'>{error}</Alert>

  if (!wallets.length)
    return <Alert className='mt-6'>No tienes wallets disponibles</Alert>

  return (
    <div className={`grid gap-6 grid-cols-1 ${onlyTwoColumn ? 'md:grid-cols-2' : 'md:grid-cols-3'} mt-6`}>
      {wallets.map(item => (
        <WalletCard key={item.id} wallet={item} />
      ))}
    </div>
  )
}