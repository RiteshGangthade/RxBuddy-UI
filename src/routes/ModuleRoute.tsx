import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import type { Module } from '../features/tenant/tenantTypes';

interface ModuleRouteProps {
  moduleCode: string;
  redirectPath?: string;
}

const ModuleRoute = ({ moduleCode, redirectPath = '/dashboard' }: ModuleRouteProps) => {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const { enabledModules } = useAppSelector((state) => state.tenant);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Super Admin has access to all modules
  if (user?.role === 'SUPER_ADMIN') {
    return <Outlet />;
  }

  // Check if module is enabled for tenant
  const isModuleEnabled = enabledModules.some((m: Module) => m.code === moduleCode);

  if (!isModuleEnabled) {
    return <Navigate to={redirectPath} replace />;
  }

  return <Outlet />;
};

export default ModuleRoute;
