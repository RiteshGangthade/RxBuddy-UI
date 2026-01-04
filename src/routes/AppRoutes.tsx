import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layout';
import { LoginPage } from '../pages/auth';
import { DashboardPage } from '../pages/dashboard';
import { TenantsListPage, TenantDetailPage, TenantFormPage } from '../pages/tenants';
import { CardsListPage, CardDetailPage, CardFormPage, CardSettingsPage } from '../pages/cards';
import { UsersListPage, UserFormPage } from '../pages/users';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';
import ModuleRoute from './ModuleRoute';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/login" element={<LoginPage />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          {/* Dashboard */}
          <Route path="/dashboard" element={<DashboardPage />} />

          {/* Super Admin Only Routes */}
          <Route element={<AdminRoute allowedRoles={['SUPER_ADMIN']} />}>
            <Route path="/tenants" element={<TenantsListPage />} />
            <Route path="/tenants/new" element={<TenantFormPage />} />
            <Route path="/tenants/:id" element={<TenantDetailPage />} />
            <Route path="/tenants/:id/edit" element={<TenantFormPage />} />
            <Route path="/admin/tenants" element={<TenantsListPage />} />
            <Route path="/admin/plans" element={<div className="p-8 text-center text-gray-500">Plans Management (Coming Soon)</div>} />
            <Route path="/admin/modules" element={<div className="p-8 text-center text-gray-500">Modules Management (Coming Soon)</div>} />
          </Route>

          {/* Admin Routes */}
          <Route element={<AdminRoute allowedRoles={['SUPER_ADMIN', 'ADMIN']} />}>
            <Route path="/users" element={<UsersListPage />} />
            <Route path="/users/new" element={<UserFormPage />} />
            <Route path="/users/:id" element={<UserFormPage />} />
            <Route path="/settings" element={<div className="p-8 text-center text-gray-500">Settings (Coming Soon)</div>} />
          </Route>

          {/* Module-Protected Routes */}
          <Route element={<ModuleRoute moduleCode="LOYALTY_CARD" />}>
            <Route path="/cards" element={<CardsListPage />} />
            <Route path="/cards/new" element={<CardFormPage />} />
            <Route path="/cards/settings" element={<CardSettingsPage />} />
            <Route path="/cards/:id" element={<CardDetailPage />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

export default AppRoutes;
