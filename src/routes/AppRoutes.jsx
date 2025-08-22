// 📁 src/routes/AppRoutes.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

// 🧭 Komponen fallback untuk rute yang tidak ditemukan
import NotFound from "../pages/NotFound";

// 🔄 Fungsi pemuat rute dari konfigurasi dinamis
import { loadRoutes } from "./loadRoutes";

const AppRoutes = () => {
  // 📦 Ambil semua rute dari konfigurasi (public & protected)
  const allRoutes = loadRoutes();

  return (
    <Routes>
      {/* 🧭 Render semua rute yang tersedia */}
      {Array.isArray(allRoutes) &&
        allRoutes.map(({ path, element, key }, index) => (
          <Route key={key || index} path={path} element={element} />
        ))}

      {/* ❌ Catch-all untuk rute yang tidak dikenal */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
