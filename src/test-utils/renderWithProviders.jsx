// src/test-utils/renderWithProviders.js
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { AuthProvider } from 'context/AuthProvider';
import { store } from 'store';

// wrapper untuk render dengan semua provider yang dibutuhkan komponen
export function renderWithProviders(ui, options) {
  function Wrapper({ children }) {
    return (
      <Provider store={store}>
        <AuthProvider>{children}</AuthProvider>
      </Provider>
    );
  }
  return render(ui, { wrapper: Wrapper, ...options });
}
