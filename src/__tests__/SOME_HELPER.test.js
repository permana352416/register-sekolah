// 📁 src/__tests__/SOME_HELPER.test.js
import { jest } from '@jest/globals'

// Opsional: mock modul yang dipakai helper (hapus jika tidak perlu)
jest.unstable_mockModule('../services/api', () => ({
  default: { get: jest.fn(), post: jest.fn(), baseURL: 'http://localhost:5000' }
}))

let targetFn
let refData // opsional

beforeAll(async () => {
  const mod = await import('../path/to/helper.js') // ganti path
  targetFn = mod.functionName // ganti nama fungsi

  // Opsional: data pembanding (JSON)
  // refData = (await import('../config/some.json')).default
})

describe('functionName', () => {
  it('menghasilkan bentuk data yang diharapkan', () => {
    const out = targetFn()
    expect(Array.isArray(out)).toBe(true)
    // Tambah asersi spesifik
  })

  it('konsisten dengan data referensi', () => {
    // Jika pakai refData
    // expect(out.length).toBe(refData.length)
  })
})
