import { Link } from "react-router-dom";
import routesConfig from "../../config/routes/routes.json";
import { useAuth } from "../../context/AuthProvider";
import Fallback from "../ui/Fallback";

const Sidebar = () => {
  const { user, loading, error } = useAuth();

  if (loading) return <Fallback type="loading" />;

  // Kirim pesan error dari hook ke Fallback
  if (error) return <Fallback type="error" message={error} />;

  const menuItems = routesConfig
    .filter(route => {
      if (!route.protected) return true;
      return user && route.role === user.role;
    })
    .map(route => ({
      label: route.label || route.path.replace("/", "").toUpperCase(),
      path: route.path,
    }));

  return (
    <nav>
      {user && (
        <div style={{ padding: '0.5rem', fontWeight: 'bold' }}>
          {user.name}
        </div>
      )}

      <ul>
        {menuItems.map(item => (
          <li key={item.path}>
            <Link to={item.path}>{item.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Sidebar;
