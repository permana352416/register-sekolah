import { jest } from '@jest/globals';

// Default routes standar untuk test
export const defaultRoutes = [
  { label: 'Home', path: '/', protected: false },
  { label: 'Dashboard', path: '/dashboard', protected: true, role: 'admin' }
];

/**
 * Set mock routes.json untuk test
 * @param {Array} customRoutes - array config menu
 */
export const setRoutes = (customRoutes = defaultRoutes) => {
  jest.unstable_mockModule('../config/routes/routes.json', () => ({
    default: customRoutes // 👈 penting! harus bungkus default
  }));
};
