import routesConfig from "../config/routes/routes.json";

// Import semua komponen yang disebut di JSON
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import AdminPanel from "../pages/AdminPanel";
import Unauthorized from "../pages/Unauthorized";
import ProtectedRoute from "../components/auth/ProtectedRoute";

// Pemetaan nama string ke komponen asli
const componentMap = {
  Login,
  Dashboard,
  AdminPanel,
  Unauthorized,
};

// Fungsi untuk ubah JSON jadi array <Route>
export const loadRoutes = () =>
  routesConfig.map(route => {
    const element = route.protected
      ? (
          <ProtectedRoute allowedRoles={[route.role]}>
            {componentMap[route.component]}
          </ProtectedRoute>
        )
      : componentMap[route.component];

    return {
      path: route.path,
      element,
    };
  });
