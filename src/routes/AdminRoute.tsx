import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';

interface AdminRouteProps {
  allowedRoles?: string[];
  redirectPath?: string;
}

const AdminRoute = ({
  allowedRoles = ['SUPER_ADMIN', 'ADMIN'],
  redirectPath = '/dashboard',
}: AdminRouteProps) => {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default AdminRoute;
