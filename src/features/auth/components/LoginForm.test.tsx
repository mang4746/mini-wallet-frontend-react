import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import LoginForm from './LoginForm'

/* =========================
   MOCKS
========================= */

// Mock navigate
const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<any>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

// Mock useAuth
const mockLogin = vi.fn()

vi.mock('../hooks/useAuth', () => ({
  useAuth: () => ({
    login: mockLogin,
  }),
}))

// Mock loginService
vi.mock('../services/authService', () => ({
  loginService: vi.fn(),
}))

import { loginService } from '../services/authService'

/* =========================
   TESTS
========================= */

describe('LoginForm', () => {
  it('renders inputs and button', () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    )

    expect(
      screen.getByPlaceholderText(/email o nombre de usuario/i)
    ).toBeInTheDocument()

    expect(
      screen.getByPlaceholderText(/contraseña/i)
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', { name: /iniciar sesión/i })
    ).toBeInTheDocument()
  })

  it('shows validation errors when submitting empty form', async () => {
    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    )

    fireEvent.click(
      screen.getByRole('button', { name: /iniciar sesión/i })
    )

    await waitFor(() => {
      expect(screen.getByText(/el usuario es obligatorio/i)).toBeInTheDocument()
      expect(screen.getByText(/la contraseña es obligatoria/i)).toBeInTheDocument()
    })
  })

  it('logs in successfully', async () => {
    ;(loginService as any).mockResolvedValue({
      success: true,
      data: { token: 'fake-token' },
    })

    render(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    )

    fireEvent.change(
      screen.getByPlaceholderText(/email o nombre de usuario/i),
      { target: { value: 'pepito' } }
    )

    fireEvent.change(
      screen.getByPlaceholderText(/contraseña/i),
      { target: { value: 'Password123!' } }
    )

    fireEvent.click(
      screen.getByRole('button', { name: /iniciar sesión/i })
    )

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('fake-token')
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard')
    })
  })
})