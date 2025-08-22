import { jest } from '@jest/globals';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Pasang mock useAuth untuk semua test yang import helper ini
jest.unstable_mockModule('../../context/AuthProvider', () =>
  import('../../__mocks__/mockAuth.js')
);

// Helper render dengan provider default
export async function renderWithProviders(ui, { route = '/' } = {}) {
  // Import komponen setelah mock siap
  const { default: Component } = await importFromUI(ui);

  return render(
    <MemoryRouter initialEntries={[route]}>
      {Component}
    </MemoryRouter>
  );
}

// Utility internal: mendukung passing langsung <Sidebar /> atau path komponen
async function importFromUI(ui) {
  // Kalau user sudah passing elemen React langsung:
  if (typeof ui === 'object' && ui.$$typeof) return { default: ui };
  // Kalau user passing string path modul:
  if (typeof ui === 'string') return await import(ui);
  throw new Error('renderWithProviders: argumen ui harus JSX element atau string path modul');
}
