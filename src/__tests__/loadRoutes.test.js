// 📁 src/__tests__/loadRoutes.test.js
import { jest } from '@jest/globals'

// ✅ path mock sudah disesuaikan
jest.unstable_mockModule('../services/api', () => ({
  default: {
    get: jest.fn(),
    post: jest.fn(),
    baseURL: 'http://localhost:5000'
  }
}))

let loadRoutes
let routesConfig

beforeAll(async () => {
  const loadRoutesModule = await import('../routes/loadRoutes.js')
  loadRoutes = loadRoutesModule.loadRoutes

  // sesuai posisi kamu tadi
  routesConfig = (await import('../config/routes/routes.json')).default
})

describe('loadRoutes', () => {
  it('mengembalikan jumlah route yang sama dengan routes.json', () => {
    const routes = loadRoutes()
    expect(routes.length).toBe(routesConfig.length)
  })

  it('memetakan setiap route ke path dan komponen yang sesuai', () => {
    const routes = loadRoutes()
    routes.forEach((route, index) => {
      expect(route.path).toBe(routesConfig[index].path)
      expect(route.element).toBeDefined()
    })
  })
})
