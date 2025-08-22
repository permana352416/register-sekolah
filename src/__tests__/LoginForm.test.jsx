// LoginForm.test.jsx
import { renderWithProviders } from '../test-utils/mockHelpers'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginForm from '../components/LoginForm'
import { MemoryRouter } from 'react-router-dom'

describe('LoginForm', () => {
  const setup = () => {
    renderWithProviders(
      <MemoryRouter>
        <LoginForm />
      </MemoryRouter>
    )
  }

  it('✅ Menampilkan input email & password', () => {
    setup()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
  })

  it('🚫 Menampilkan error jika submit dengan field kosong', async () => {
    setup()
    const user = userEvent.setup()
    await user.click(screen.getByRole('button', { name: /login/i }))
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument()
    expect(screen.getByText(/password is required/i)).toBeInTheDocument()
  })

  it('📨 Memanggil handler login jika input valid', async () => {
    const mockOnLogin = vi.fn()
    renderWithProviders(
      <MemoryRouter>
        <LoginForm onLogin={mockOnLogin} />
      </MemoryRouter>
    )
    const user = userEvent.setup()
    await user.type(screen.getByLabelText(/email/i), 'user@example.com')
    await user.type(screen.getByLabelText(/password/i), 'secret123')
    await user.click(screen.getByRole('button', { name: /login/i }))

    expect(mockOnLogin).toHaveBeenCalledWith({
      email: 'user@example.com',
      password: 'secret123'
    })
  })
})
