import { screen } from '@testing-library/react';
import { renderWithProviders } from './testUtils/renderWithProviders.js';

describe('Sidebar', () => {
  it('menampilkan nama user dari useAuth', async () => {
    // Render Sidebar dengan router & mock auth
    await renderWithProviders(<Sidebar />);

    expect(screen.getByText(/Test User/i)).toBeInTheDocument();
  });
});
