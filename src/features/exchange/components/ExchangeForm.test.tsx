import { render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import ExchangeForm from './ExchangeForm'
import userEvent from '@testing-library/user-event'

/* =========================
   Mocks simples
========================= */

vi.mock('@/hooks', () => ({
  useAlert: () => ({
    showAlert: vi.fn(),
  }),
}))

vi.mock('@/components/ui', () => ({
  Alert: ({ children }: any) => <div>{children}</div>,
  LoadingScreen: () => <div>Cargando...</div>,
}))

vi.mock('./ExchangeDetails', () => ({
  default: () => <div>Exchange Details</div>,
}))

vi.mock('@/components/form/FormSelect', () => ({
  default: ({ label, options = [], ...props }: any) => (
    <select aria-label={label} {...props}>
      {options.map((option: any) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
}))

vi.mock('@/components', () => ({
  FormInput: ({ helperText, error, icon, ...props }: any) => (
    <input {...props} />
  ),
}))

vi.mock('@/features/dashboard/services', () => ({
  getWalletsService: vi.fn(),
}))

vi.mock('../services/exchangeService', () => ({
  createExchangeService: vi.fn(),
  confirmExchangeService: vi.fn(),
  rejectExchangeService: vi.fn(),
}))

import { getWalletsService } from '@/features/dashboard/services'
import { createExchangeService } from '../services/exchangeService'

/* =========================
   Datos fake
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
]

const mockPreview = {
  id: 'exchange-1',
  amount_from: '100',
  amount_to: '0.002',
  rate: '50000',
  status: 'PENDING',
  created_at: '',
  updated_at: '',
  from_wallet: mockWallets[0],
  to_wallet: mockWallets[0],
}

/* =========================
   Tests 
========================= */

describe('ExchangeForm', () => {

  const mockedGetWallets = vi.mocked(getWalletsService)
  const mockedCreateExchange = vi.mocked(createExchangeService)

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('muestra loading inicialmente', async () => {
    mockedGetWallets.mockResolvedValue({
      success: true,
      data: mockWallets,
    } as any)

    render(<ExchangeForm />)

    expect(screen.getByText(/cargando/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(mockedGetWallets).toHaveBeenCalled()
    })
  })

  it('renderiza formulario después de cargar wallets', async () => {
    mockedGetWallets.mockResolvedValue({
      success: true,
      data: mockWallets,
    } as any)

    render(<ExchangeForm />)

    await waitFor(() => {
      expect(screen.getByText(/intercambiar/i)).toBeInTheDocument()
      expect(screen.getByText(/continuar/i)).toBeInTheDocument()
    })
  })

  it('pasa al paso 2 cuando el exchange es exitoso', async () => {

    mockedGetWallets.mockResolvedValue({
      success: true,
      data: mockWallets,
    } as any)

    mockedCreateExchange.mockResolvedValue({
      success: true,
      data: mockPreview,
    } as any)

    render(<ExchangeForm />)

    await waitFor(() => screen.getByText(/continuar/i))

    await userEvent.selectOptions(
      screen.getByLabelText(/moneda origen/i),
      '1'
    )

    await userEvent.selectOptions(
      screen.getByLabelText(/moneda destino/i),
      '1'
    )

    await userEvent.type(
      screen.getByPlaceholderText(/monto a intercambiar/i),
      '100'
    )

    await userEvent.click(screen.getByText(/continuar/i))

    await waitFor(() => {
      expect(mockedCreateExchange).toHaveBeenCalled()
    })
  })

})