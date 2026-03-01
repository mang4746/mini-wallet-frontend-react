import { render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import WalletList from './WalletList'

/* =========================
   Mocks
========================= */

vi.mock('../services/walletService', () => ({
  getWalletsService: vi.fn(),
}))

vi.mock('@/components/ui', () => ({
  Alert: ({ children }: any) => <div>{children}</div>,
  LoadingScreen: () => <div>Cargando...</div>,
}))

vi.mock('./WalletCard', () => ({
  default: ({ wallet }: any) => (
    <div data-testid="wallet-card">
      {wallet.currency.code}
    </div>
  ),
}))

import { getWalletsService } from '../services/walletService'

const mockedGetWallets = vi.mocked(getWalletsService)

/* =========================
   Datos Fake
========================= */

const mockWallets = [
  {
    id: '1',
    balance: '1000',
    currency: {
      id: '1',
      code: 'USD',
      name: 'Dollar',
      currency_type: 'FIAT',
      precision: 2,
    },
  },
  {
    id: '2',
    balance: '0.5',
    currency: {
      id: '2',
      code: 'BTC',
      name: 'Bitcoin',
      currency_type: 'CRYPTO',
      precision: 8,
    },
  },
]

/* =========================
   Tests
========================= */

describe('WalletList', () => {

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('muestra loading inicialmente', async () => {
    mockedGetWallets.mockResolvedValue({
      success: true,
      data: mockWallets,
    } as any)

    render(<WalletList />)

    expect(screen.getByText(/cargando/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(mockedGetWallets).toHaveBeenCalled()
    })
  })

  it('muestra error cuando la API falla', async () => {
    mockedGetWallets.mockResolvedValue({
      success: false,
      message: 'Error del servidor',
      data: null,
    } as any)

    render(<WalletList />)

    await waitFor(() => {
      expect(screen.getByText(/error del servidor/i)).toBeInTheDocument()
    })
  })

  it('muestra mensaje cuando no hay wallets', async () => {
    mockedGetWallets.mockResolvedValue({
      success: true,
      data: [],
    } as any)

    render(<WalletList />)

    await waitFor(() => {
      expect(
        screen.getByText(/no tienes wallets disponibles/i)
      ).toBeInTheDocument()
    })
  })

  it('renderiza las wallets correctamente', async () => {
    mockedGetWallets.mockResolvedValue({
      success: true,
      data: mockWallets,
    } as any)

    render(<WalletList />)

    await waitFor(() => {
      const cards = screen.getAllByTestId('wallet-card')
      expect(cards).toHaveLength(2)
      expect(screen.getByText('USD')).toBeInTheDocument()
      expect(screen.getByText('BTC')).toBeInTheDocument()
    })
  })

})