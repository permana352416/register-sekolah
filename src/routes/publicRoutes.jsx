// 📁 src/routes/publicRoutes.jsx
import Login from "../pages/Login";
import Register from "../pages/Register";

export const publicRoutes = [
  { path: "/", element: <Login />, redirect: true },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
];
