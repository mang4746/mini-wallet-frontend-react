import { render, screen, waitFor } from '@testing-library/react'
import { vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import HistoryList from './HistoryList'

/* =========================
   Mocks
========================= */

vi.mock('@/features/exchange/services/exchangeService', () => ({
  listExchangesService: vi.fn(),
}))

vi.mock('@/components/ui', () => ({
  Alert: ({ children }: any) => <div>{children}</div>,
  LoadingScreen: () => <div>Cargando...</div>,
  Modal: ({ isOpen, children }: any) =>
    isOpen ? <div data-testid="modal">{children}</div> : null,
}))

vi.mock('@/components/ui/Pagination', () => ({
  default: () => <div data-testid="pagination">Pagination</div>,
}))

vi.mock('./HistoryItem', () => ({
  default: ({ currencyExchange, renderActions }: any) => (
    <div data-testid="history-item">
      {currencyExchange.id}
      {renderActions?.(currencyExchange)}
    </div>
  ),
}))

vi.mock('./HistoryFilter', () => ({
  default: ({ onChange }: any) => (
    <button
      data-testid="filter-button"
      onClick={() => onChange('COMPLETED')}
    >
      Filtrar
    </button>
  ),
}))

vi.mock('@/features/exchange/components', () => ({
  ExchangeDetails: ({ currencyExchange }: any) => (
    <div data-testid="exchange-details">
      {currencyExchange.id}
    </div>
  ),
}))

import { listExchangesService } from '@/features/exchange/services/exchangeService'

const mockedListExchanges = vi.mocked(listExchangesService)

/* =========================
   Data Fake
========================= */

const mockExchange = {
  id: 'ex-1',
  status: 'COMPLETED',
  amount_from: '100',
  amount_to: '0.002',
  created_at: '2024-01-01',
  from_wallet: {
    currency: { precision: 2, code: 'USD', currency_type: 'FIAT' },
  },
  to_wallet: {
    currency: { precision: 8, code: 'BTC', currency_type: 'CRYPTO' },
  },
}

const mockPagination = {
  current_page: 1,
  total_pages: 1,
  total_count: 1,
  per_page: 10,
}

/* =========================
   Tests
========================= */

describe('HistoryList', () => {

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('muestra loading inicialmente', async () => {
    mockedListExchanges.mockResolvedValue({
      success: true,
      data: [mockExchange],
      meta: { pagination: mockPagination },
    } as any)

    render(<HistoryList />)

    expect(screen.getByText(/cargando/i)).toBeInTheDocument()

    await waitFor(() => {
      expect(mockedListExchanges).toHaveBeenCalled()
    })
  })

  it('muestra error cuando API falla', async () => {
    mockedListExchanges.mockResolvedValue({
      success: false,
      message: 'Error del servidor',
      data: null,
    } as any)

    render(<HistoryList />)

    await waitFor(() => {
      expect(screen.getByText(/error del servidor/i)).toBeInTheDocument()
    })
  })

  it('muestra mensaje cuando no hay intercambios', async () => {
    mockedListExchanges.mockResolvedValue({
      success: true,
      data: [],
      meta: { pagination: mockPagination },
    } as any)

    render(<HistoryList />)

    await waitFor(() => {
      expect(
        screen.getByText(/no tienes intercambios realizados/i)
      ).toBeInTheDocument()
    })
  })

  it('renderiza los intercambios correctamente', async () => {
    mockedListExchanges.mockResolvedValue({
      success: true,
      data: [mockExchange],
      meta: { pagination: mockPagination },
    } as any)

    render(<HistoryList />)

    await waitFor(() => {
      expect(screen.getAllByTestId('history-item')).toHaveLength(1)
      expect(screen.getByText('ex-1')).toBeInTheDocument()
      expect(screen.getByTestId('pagination')).toBeInTheDocument()
    })
  })

  it('abre el modal al hacer click en ver detalle', async () => {
    mockedListExchanges.mockResolvedValue({
      success: true,
      data: [mockExchange],
      meta: { pagination: mockPagination },
    } as any)

    render(<HistoryList />)

    await waitFor(() => {
      expect(screen.getByTestId('history-item')).toBeInTheDocument()
    })

    const historyItem = screen.getByTestId('history-item')
    const viewButton = historyItem.querySelector('button')!

    await userEvent.click(viewButton)

    await waitFor(() => {
      expect(screen.getByTestId('modal')).toBeInTheDocument()
      expect(screen.getByTestId('exchange-details')).toBeInTheDocument()
    })
  })

})