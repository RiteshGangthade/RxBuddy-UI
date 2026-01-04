export interface User {
  id: number;
  name: string;
  phone: string;
  email?: string;
  employeeId?: string;
  joiningDate?: string;
  addressLine?: string;
  city?: string;
  state?: string;
  pincode?: string;
  country: string;
  salary?: number;
  profilePhotoPath?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface UserWithTenant extends User {
  tenantId?: number;
  tenantName?: string;
  roleId?: number;
  roleName?: string;
  role: string;
  permissions: string[];
}

export interface CreateUserRequest {
  name: string;
  phone: string;
  email?: string;
  password?: string;
  employeeId?: string;
  joiningDate?: string;
  addressLine?: string;
  city?: string;
  state?: string;
  pincode?: string;
  salary?: number;
  roleId: number;
  tenantId?: number;
}

export interface Role {
  id: number;
  name: string;
  code: string;
  displayName?: string;
  description?: string;
  isSystemRole: boolean;
  isActive: boolean;
}

export interface Permission {
  id: number;
  module: string;
  action: string;
  code: string;
  description?: string;
}

export interface UserState {
  users: UserWithTenant[];
  selectedUser: UserWithTenant | null;
  roles: Role[];
  permissions: Permission[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    size: number;
    totalElements: number;
    totalPages: number;
  };
}
