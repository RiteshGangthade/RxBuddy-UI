import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUserById, createUser, updateUser, fetchRoles } from '../../features/user/userSlice';
import { fetchTenants } from '../../features/tenant/tenantSlice';
import { PageHeader } from '../../components/layout';
import { Button, Input, Select, Card, CardHeader, Spinner } from '../../components/common';
import type { CreateUserRequest } from '../../features/user/userTypes';

const UserFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedUser, roles, loading } = useAppSelector((state) => state.user);
  const { tenants } = useAppSelector((state) => state.tenant);
  const { user: currentUser } = useAppSelector((state) => state.auth);
  const isEdit = Boolean(id);
  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN';

  const [formData, setFormData] = useState<CreateUserRequest>({
    name: '',
    phone: '',
    email: '',
    password: '',
    roleId: 0,
    tenantId: currentUser?.tenantId,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    dispatch(fetchRoles());
    if (isSuperAdmin) {
      dispatch(fetchTenants({}));
    }
    if (id) {
      dispatch(fetchUserById(Number(id)));
    }
  }, [dispatch, id, isSuperAdmin]);

  useEffect(() => {
    if (isEdit && selectedUser) {
      setFormData({
        name: selectedUser.name,
        phone: selectedUser.phone,
        email: selectedUser.email || '',
        password: '',
        roleId: selectedUser.roleId || 0,
        tenantId: selectedUser.tenantId,
      });
    }
  }, [isEdit, selectedUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'roleId' || name === 'tenantId' ? Number(value) : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Phone must be 10 digits';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!isEdit && !formData.password) {
      newErrors.password = 'Password is required';
    } else if (!isEdit && formData.password && formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.roleId) {
      newErrors.roleId = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const dataToSubmit = { ...formData };
      if (isEdit && !dataToSubmit.password) {
        delete (dataToSubmit as any).password;
      }

      if (isEdit && id) {
        await dispatch(updateUser({ id: Number(id), data: dataToSubmit })).unwrap();
      } else {
        await dispatch(createUser(dataToSubmit)).unwrap();
      }
      navigate('/users');
    } catch (error) {
      console.error('Failed to save user:', error);
    }
  };

  if (loading && isEdit) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const roleOptions = [
    { value: '', label: 'Select a role' },
    ...roles
      .filter((role) => isSuperAdmin || role.name !== 'SUPER_ADMIN')
      .map((role) => ({
        value: role.id.toString(),
        label: role.displayName || role.name,
      })),
  ];

  const tenantOptions = [
    { value: '', label: 'Select a tenant' },
    ...tenants.map((tenant) => ({
      value: tenant.id.toString(),
      label: tenant.name,
    })),
  ];

  return (
    <div>
      <PageHeader
        title={isEdit ? 'Edit User' : 'Add New User'}
        subtitle={isEdit ? `Editing ${selectedUser?.name}` : 'Create a new system user'}
        action={
          <Button variant="secondary" onClick={() => navigate('/users')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        }
      />

      <form onSubmit={handleSubmit}>
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">User Information</h3>
          </CardHeader>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Full Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Enter full name"
              />
              <Input
                label="Phone Number *"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
                placeholder="10-digit phone number"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="email@example.com"
              />
              <Input
                label={isEdit ? 'New Password (leave blank to keep current)' : 'Password *'}
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                placeholder={isEdit ? 'Enter new password' : 'Enter password'}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Role *"
                name="roleId"
                value={formData.roleId?.toString() || ''}
                onChange={handleChange}
                options={roleOptions}
                error={errors.roleId}
              />
              {isSuperAdmin && (
                <Select
                  label="Tenant"
                  name="tenantId"
                  value={formData.tenantId?.toString() || ''}
                  onChange={handleChange}
                  options={tenantOptions}
                />
              )}
            </div>
          </div>
        </Card>

        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => navigate('/users')}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            <Save className="w-4 h-4 mr-2" />
            {loading ? 'Saving...' : isEdit ? 'Update User' : 'Create User'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserFormPage;
