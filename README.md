# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## 🧪 Testing Setup: `renderWithProviders`

### 🎯 Tujuan
`renderWithProviders` adalah helper untuk menguji komponen yang:
- Menggunakan **React Router** (`Link`, `NavLink`, `useNavigate`, dsb.)
- Memanggil **`useAuth`** dari `context/AuthProvider`

Helper ini memastikan:
1. Komponen dibungkus `MemoryRouter` saat diuji → Router context tersedia
2. `useAuth` otomatis dimock → tidak perlu setup berulang
3. Path mock **selalu identik** dengan path di komponen

---

### 📦 Struktur Folder
src/ mocks/ mockAuth.js # Mock global useAuth tests/ testUtils/ renderWithProviders.js # Helper render reusable Sidebar.test.jsx # Contoh test components/ layout/ Sidebar.jsx context/ AuthProvider.js

---

### 🛠 `src/__mocks__/mockAuth.js`
```js
import { jest } from '@jest/globals';

export const mockUseAuth = jest.fn(() => ({
  user: { name: 'Test User' },
  loading: false,
  error: null,
  login: jest.fn(),
  logout: jest.fn()
}));

const authModulePath = '../context/AuthProvider';

jest.unstable_mockModule(authModulePath, () => ({
  useAuth: mockUseAuth
}));

const { useAuth } = await import(authModulePath);
export { useAuth };

import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

export function renderWithProviders(ui, { route = '/' } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      {ui}
    </MemoryRouter>
  );
}

import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils/renderWithProviders.js';
import Sidebar from '../components/layout/Sidebar.jsx';

describe('Sidebar', () => {
  it('menampilkan nama user dari useAuth', () => {
    renderWithProviders(<Sidebar />);
    expect(screen.getByText(/Test User/i)).toBeInTheDocument();
  });
});

flowchart TD
    A[Test Memanggil renderWithProviders] --> B[Pasang MemoryRouter]
    B --> C[Load Mock useAuth dari __mocks__/mockAuth.js]
    C --> D[Render Komponen dengan Context Router & Auth]
    D --> E[Komponen Bisa Akses Router API & Data Auth]
