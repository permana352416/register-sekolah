import React from "react";
import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import {
  renderWithProviders,
  loginAs,
  mockUseNavigate,
} from "../test-utils/mockHelpers";

import ProtectedRoute from "../components/auth/ProtectedRoute";

// Dummy pages
function AdminPage() {
  return <h1>Admin Dashboard</h1>;
}
function HomePage() {
  return <h1>Home Page</h1>;
}
function LoginPage() {
  return <h1>Login Page</h1>;
}
function UnauthorizedPage() {
  return <h1>Unauthorized</h1>;
}

describe("ProtectedRoute & route protection integration", () => {
  it("🚫 Guest → redirect ke /login", () => {
    loginAs(null); // guest

    renderWithProviders(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Login Page/i)).toBeInTheDocument();
    expect(screen.queryByText(/Admin Dashboard/i)).toBeNull();
  });

  it("🚫 Non-admin logged in → redirect ke /unauthorized", () => {
    loginAs("user");

    renderWithProviders(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Unauthorized/i)).toBeInTheDocument();
    expect(screen.queryByText(/Admin Dashboard/i)).toBeNull();
  });

  it("✅ Admin logged in → akses diberikan", () => {
    loginAs("admin");
    const mockNavigate = mockUseNavigate();

    renderWithProviders(
      <MemoryRouter initialEntries={["/admin"]}>
        <Routes>
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<HomePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(mockNavigate).not.toHaveBeenCalled();
    expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
  });
});

