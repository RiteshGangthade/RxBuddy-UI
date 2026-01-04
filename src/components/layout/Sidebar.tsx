import React from 'react';
import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  Building2,
  CreditCard,
  Users,
  Package,
  FileText,
  Settings,
  Layers,
  Stethoscope,
  Truck,
  Bell,
  BarChart3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { toggleSidebarCollapse } from '../../features/ui/uiSlice';

interface NavItem {
  name: string;
  path: string;
  icon: React.ReactNode;
  moduleCode?: string;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'Tenants', path: '/admin/tenants', icon: <Building2 className="w-5 h-5" />, adminOnly: true },
  { name: 'Plans', path: '/admin/plans', icon: <Layers className="w-5 h-5" />, adminOnly: true },
  { name: 'Modules', path: '/admin/modules', icon: <Package className="w-5 h-5" />, adminOnly: true },
  { name: 'Loyalty Cards', path: '/cards', icon: <CreditCard className="w-5 h-5" />, moduleCode: 'LOYALTY_CARD' },
  { name: 'Users', path: '/users', icon: <Users className="w-5 h-5" />, moduleCode: 'USER_MANAGEMENT' },
  { name: 'Inventory', path: '/inventory', icon: <Package className="w-5 h-5" />, moduleCode: 'INVENTORY' },
  { name: 'Billing', path: '/billing', icon: <FileText className="w-5 h-5" />, moduleCode: 'BILLING' },
  { name: 'Customers', path: '/customers', icon: <Users className="w-5 h-5" />, moduleCode: 'CUSTOMER' },
  { name: 'Doctors', path: '/doctors', icon: <Stethoscope className="w-5 h-5" />, moduleCode: 'DOCTOR' },
  { name: 'Suppliers', path: '/suppliers', icon: <Truck className="w-5 h-5" />, moduleCode: 'SUPPLIER' },
  { name: 'Reports', path: '/reports', icon: <BarChart3 className="w-5 h-5" />, moduleCode: 'REPORTS' },
  { name: 'Notifications', path: '/notifications', icon: <Bell className="w-5 h-5" />, moduleCode: 'NOTIFICATIONS' },
  { name: 'Settings', path: '/settings', icon: <Settings className="w-5 h-5" /> },
];

const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const { sidebarCollapsed, enabledModules } = useAppSelector((state) => state.ui);
  const { user } = useAppSelector((state) => state.auth);

  const isSuperAdmin = user?.role === 'SUPER_ADMIN';

  const isModuleEnabled = (moduleCode?: string): boolean => {
    if (!moduleCode) return true;
    if (isSuperAdmin) return true;
    return enabledModules.some((m) => m.code === moduleCode);
  };

  const filteredNavItems = navItems.filter((item) => {
    if (item.adminOnly && !isSuperAdmin) return false;
    return isModuleEnabled(item.moduleCode);
  });

  return (
    <aside
      className={clsx(
        'fixed left-0 top-0 h-full bg-white border-r border-gray-200 transition-all duration-300 z-40',
        sidebarCollapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
        {!sidebarCollapsed && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">RX</span>
            </div>
            <span className="font-semibold text-gray-900">RXBuddy</span>
          </div>
        )}
        {sidebarCollapsed && (
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mx-auto">
            <span className="text-white font-bold text-sm">RX</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100vh-8rem)] scrollbar-thin">
        {filteredNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              clsx(
                'sidebar-item',
                isActive && 'sidebar-item-active',
                sidebarCollapsed && 'justify-center px-2'
              )
            }
            title={sidebarCollapsed ? item.name : undefined}
          >
            {item.icon}
            {!sidebarCollapsed && <span>{item.name}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse button */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-200 bg-white">
        <button
          onClick={() => dispatch(toggleSidebarCollapse())}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
        >
          {sidebarCollapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
