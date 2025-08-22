export const useAuth = () => ({
  user: { name: 'Mock Admin', role: 'admin' },
  loading: false,
  error: null,
  logout: vi.fn(),
  login: vi.fn()
});
