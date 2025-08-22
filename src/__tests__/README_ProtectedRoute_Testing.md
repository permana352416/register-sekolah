# 🛡️ Testing ProtectedRoute

## Tujuan
Menguji proteksi route berbasis role & login state di komponen `ProtectedRoute`:
- Guest diarahkan ke `/login`
- Non-admin diarahkan ke `/unauthorized`
- Admin diberikan akses

---

## 📂 Lokasi File
- Komponen: `src/components/auth/ProtectedRoute.jsx`
- Test: `src/__tests__/ProtectedRoute.test.jsx`
- Helper mock: `src/test-utils/mockHelpers.jsx`

---

## 🧩 Tools & Helper
### `loginAs(role)`
- Mengatur nilai `useAuth().user` di test:
  - `loginAs(null)` → guest
  - `loginAs("user")` → user tanpa hak admin
  - `loginAs("admin")` → user admin

### `renderWithProviders(ui)`
- Wrapper untuk render komponen dengan context/store sesuai kebutuhan.

### `mockUseNavigate()`
- Digunakan **hanya** di cabang yang memang memanggil hook `useNavigate()` secara langsung.

---

## 🧪 Pola Testing
### 1. Guest → assert render
Gunakan *assert render* karena `<Navigate />` tidak memicu spy navigate:
```js
loginAs(null);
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
