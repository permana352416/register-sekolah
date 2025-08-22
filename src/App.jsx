// 📦 App.jsx: entry point utama aplikasi React
// 🔁 Membungkus semua route dengan BrowserRouter
// 🔐 Menyediakan konteks autentikasi ke seluruh aplikasi

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthProvider';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
