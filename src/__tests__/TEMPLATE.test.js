// ✅ Sesuaikan path ini: dari folder test ke file yang mau di-mock
import { jest } from '@jest/globals'

// 1️⃣ Mock modul yang dibutuhkan
// Ganti '../services/api' sesuai path relatif test ini ke file yang dimock
jest.unstable_mockModule('../services/api', () => ({
  default: {
    get: jest.fn(),
    post: jest.fn(),
    baseURL: 'http://localhost:5000'
  }
}))

// 2️⃣ Variabel modul target & data pendukung
let targetFunction
let referenceData

// 3️⃣ Dynamic import di beforeAll
beforeAll(async () => {
  // Ganti '../path/to/module.js' ke modul yang mau dites
  const module = await import('../path/to/module.js')
  // Ganti 'functionName' ke nama fungsi yang mau dites
  targetFunction = module.functionName

  // Opsional: import data pembanding, misal JSON
  // Ganti '../path/to/data.json' sesuai kebutuhan
  referenceData = (await import('../path/to/data.json')).default
})

// 4️⃣ Test suite
describe('functionName', () => {
  it('memberikan output yang sesuai dengan data referensi', () => {
    const result = targetFunction()
    expect(result.length).toBe(referenceData.length)
  })

  it('memenuhi struktur data yang diharapkan', () => {
    const result = targetFunction()
    result.forEach((item, i) => {
      expect(item).toHaveProperty('path', referenceData[i].path)
      expect(item).toHaveProperty('element')
    })
  })
})
