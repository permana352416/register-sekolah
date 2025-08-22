// Pastikan path ini sama seperti import di komponen
import { jest } from '@jest/globals';

// Satu instance mock untuk semua test
export const mockUseAuth = jest.fn();

// Mock module AuthProvider global
jest.unstable_mockModule('../context/AuthProvider', () => ({
  useAuth: mockUseAuth
}));

// ===== Helper state default =====
export const asAdmin = () => {
  mockUseAuth.mockReturnValue({
    user: { name: 'Test User', role: 'admin' },
    loading: false,
    error: null,
    login: jest.fn(),
    logout: jest.fn()
  });
};

export const asGuest = () => {
  mockUseAuth.mockReturnValue({
    user: null,
    loading: false,
    error: null,
    login: jest.fn(),
    logout: jest.fn()
  });
};

export const asLoading = () => {
  mockUseAuth.mockReturnValue({
    user: null,
    loading: true,
    error: null,
    login: jest.fn(),
    logout: jest.fn()
  });
};

export const asError = (message = 'Error') => {
  mockUseAuth.mockReturnValue({
    user: null,
    loading: false,
    error: message,
    login: jest.fn(),
    logout: jest.fn()
  });
};
