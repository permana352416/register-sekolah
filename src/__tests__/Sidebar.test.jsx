import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test-utils/renderWithProviders';
import { getAdminLink } from '../test-utils/getAdminLink';
import { loginAs } from '../test-utils/loginAs';
import Sidebar from '../components/layout/Sidebar';
import * as AuthContext from '../context/AuthProvider';

// Spy sekali untuk semua test
vi.spyOn(AuthContext, 'useAuth');

beforeEach(() => {
  // Default sebelum setiap test = admin user
  loginAs({ name: 'Admin User', role: 'admin' });
});

describe('Sidebar', () => {
  it('menampilkan nama user saat login admin', () => {
    renderWithProviders(<Sidebar />);
    expect(screen.getByText(/Admin User/i, { exact: false })).toBeInTheDocument();
  });

  it('tidak menampilkan menu admin saat guest', () => {
    // Override ke guest/null
    loginAs(null);

    renderWithProviders(<Sidebar />);
    expect(screen.queryByText(/Panel Admin/i)).not.toBeInTheDocument();
  });

  it('navigasi berjalan saat link admin diklik', async () => {
    renderWithProviders(<Sidebar />);
    await userEvent.click(getAdminLink());

    // Karena Sidebar pakai <Link>, cek perubahan URL
    expect(window.location.pathname).toBe('/admin');
  });
});
