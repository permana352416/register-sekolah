// 📁 src/__tests__/SOME_COMPONENT.test.jsx
import { jest } from '@jest/globals'
import React from 'react'
import { render } from '@testing-library/react'

// Opsional: mock API jika dipakai di dalam komponen
jest.unstable_mockModule('../services/api', () => ({
  default: { get: jest.fn(), post: jest.fn(), baseURL: 'http://localhost:5000' }
}))

// Partial mock router: override yang perlu saja
const routeMock = jest.fn()
jest.unstable_mockModule('react-router-dom', async () => {
  const actual = await jest.requireActual('react-router-dom')
  return {
    ...actual,
    // Hapus kedua override ini jika tidak perlu inspeksi Route
    Routes: ({ children }) => <div data-testid="routes">{children}</div>,
    Route: (props) => { routeMock(props); return null }
  }
})

let Component
beforeAll(async () => {
  Component = (await import('../path/to/Component.jsx')).default // ganti path
})

beforeEach(() => routeMock.mockClear())

describe('Component', () => {
  it('render tanpa crash', () => {
    render(<Component />)
  })

  // Contoh kalau komponen membangun <Route>
  it('membangun Route sesuai harapan', () => {
    render(<Component />)
    expect(routeMock).toHaveBeenCalled() // atau cek props path/element
  })
})
