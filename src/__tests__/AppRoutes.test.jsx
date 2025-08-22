// 📁 src/__tests__/AppRoutes.test.jsx
import { jest } from '@jest/globals'
import React from 'react'
import { render } from '@testing-library/react'

// 1️⃣ Mock API service (kalau loadRoutes memanggil API)
jest.unstable_mockModule('../services/api', () => ({
  default: {
    get: jest.fn(),
    post: jest.fn(),
    baseURL: 'http://localhost:5000'
  }
}))

// 2️⃣ Mock react-router-dom secara partial
const routeMock = jest.fn()
jest.unstable_mockModule('react-router-dom', async () => {
  const actual = await jest.requireActual('react-router-dom')
  return {
    ...actual,
    Routes: ({ children }) => <div data-testid="routes">{children}</div>,
    Route: (props) => {
      routeMock(props)
      return null
    }
  }
})

let AppRoutes
let routesConfig

beforeAll(async () => {
  AppRoutes = (await import('../routes/AppRoutes.jsx')).default
  routesConfig = (await import('../config/routes/routes.json')).default
})

beforeEach(() => {
  routeMock.mockClear()
})

describe('AppRoutes', () => {
  it('membuat jumlah <Route> sesuai config + NotFound', () => {
    render(<AppRoutes />)
    expect(routeMock).toHaveBeenCalledTimes(routesConfig.length + 1)
  })

  it('setiap <Route> punya path sesuai config + *', () => {
    render(<AppRoutes />)
    const paths = routeMock.mock.calls.map(([props]) => props.path)
    expect(paths).toEqual([...routesConfig.map(r => r.path), '*'])
  })

  it('setiap <Route> punya element yang terdefinisi', () => {
    render(<AppRoutes />)
    routeMock.mock.calls.forEach(([props]) => {
      expect(props.element).toBeDefined()
    })
  })
})
