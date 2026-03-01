import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi } from 'vitest'
import RegisterForm from './RegisterForm'

const mockNavigate = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<any>('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const mockLogin = vi.fn()

vi.mock('../hooks/useAuth', () => ({
  useAuth: () => ({
    login: mockLogin,
  }),
}))

vi.mock('../services/authService', () => ({
  registerService: vi.fn(),
}))

import { registerService } from '../services/authService'

describe('RegisterForm', () => {
  it('procesa todas los inptus', () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    )

    expect(screen.getByPlaceholderText(/nombre/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/apellido/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/^contraseña$/i)).toBeInTheDocument()
    expect(
      screen.getByPlaceholderText(/confirmar contraseña/i)
    ).toBeInTheDocument()
  })

  it('muestra errores de validación en envíos vacíos', async () => {
    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    )

    fireEvent.click(
      screen.getByRole('button', { name: /registrarse/i })
    )

    await waitFor(() => {
      expect(screen.getByText(/el correo es obligatorio/i)).toBeInTheDocument()
      expect(screen.getByText(/el nombre es obligatorio/i)).toBeInTheDocument()
    })
  })

  it('se registra exitosamente', async () => {
    ;(registerService as any).mockResolvedValue({
      success: true,
      data: { token: 'fake-token' },
    })

    render(
      <MemoryRouter>
        <RegisterForm />
      </MemoryRouter>
    )

    fireEvent.change(screen.getByPlaceholderText(/nombre/i), {
      target: { value: 'Juan' },
    })

    fireEvent.change(screen.getByPlaceholderText(/apellido/i), {
      target: { value: 'Perez' },
    })

    fireEvent.change(screen.getByPlaceholderText(/email/i), {
      target: { value: 'juan@test.com' },
    })

    fireEvent.change(screen.getByPlaceholderText(/^contraseña$/i), {
      target: { value: 'Password123!' },
    })

    fireEvent.change(
      screen.getByPlaceholderText(/confirmar contraseña/i),
      {
        target: { value: 'Password123!' },
      }
    )

    fireEvent.change(screen.getByPlaceholderText(/fecha de nacimiento/i), {
      target: { value: '2000-01-01' },
    })

    fireEvent.click(
      screen.getByRole('button', { name: /registrarse/i })
    )

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith('fake-token')
      expect(mockNavigate).toHaveBeenCalledWith('/dashboard')
    })
  })
})