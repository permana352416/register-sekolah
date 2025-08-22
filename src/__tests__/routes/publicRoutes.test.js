import { vi } from "vitest";
import { renderWithProviders, loginAs } from "test-utils/mockHelpers";
import { screen } from "@testing-library/react";
import ProtectedRoute from "components/ProtectedRoute"; // path sesuai lokasi asli
import { MemoryRouter, Routes, Route } from "react-router-dom";

describe("Route protection integration", () => {
  it("blocks guest access to /admin and redirects", () => {
    const mockNavigate = vi.fn();

    loginAs("guest");

    renderWithProviders(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute navigate={mockNavigate}>
                <div>Admin Page</div>
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<div>Login Page</div>} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/login page/i)).toBeInTheDocument();
  });

  it("grants admin access to /admin", () => {
    loginAs("admin");

    renderWithProviders(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <div>Admin Page</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/admin page/i)).toBeInTheDocument();
  });
});
