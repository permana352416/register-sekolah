import React from "react";
import { render } from "@testing-library/react";
import { vi } from "vitest";

// Simulasi state auth
let userValue = null;

export function loginAs(role) {
  if (!role) {
    userValue = null;
  } else {
    userValue = { role, name: "Test User" };
  }
}

// Mock useAuth agar test bisa kontrol user & loading state
vi.mock("../context/AuthProvider", async () => {
  const actual = await vi.importActual("../context/AuthProvider");
  return {
    ...actual,
    useAuth: () => ({
      user: userValue,
      loading: false,
    }),
  };
});

// Render helper
export function renderWithProviders(ui, options = {}) {
  return render(ui, { ...options });
}

// Mock navigate
export function mockUseNavigate() {
  const mockNavigate = vi.fn();
  vi.mock("react-router-dom", async () => {
    const actual = await vi.importActual("react-router-dom");
    return {
      ...actual,
      useNavigate: () => mockNavigate,
    };
  });
  return mockNavigate;
}
