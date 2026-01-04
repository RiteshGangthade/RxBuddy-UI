import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Users, MoreVertical } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchUsers } from '../../features/user/userSlice';
import { PageHeader } from '../../components/layout';
import { Button, Table, Pagination, Badge, SearchInput, Spinner, EmptyState } from '../../components/common';
import type { UserWithTenant } from '../../features/user/userTypes';

const UsersListPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { users, loading, pagination } = useAppSelector((state) => state.user);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchUsers({ page: 0, size: 20 }));
  }, [dispatch]);

  const handlePageChange = (page: number) => {
    dispatch(fetchUsers({ page, size: pagination.size }));
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.phone.includes(searchTerm) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleBadge = (role: string) => {
    const variants: Record<string, 'primary' | 'secondary' | 'success' | 'warning'> = {
      SUPER_ADMIN: 'primary',
      ADMIN: 'success',
      MANAGER: 'warning',
      STAFF: 'secondary',
    };
    return <Badge variant={variants[role] || 'secondary'}>{role}</Badge>;
  };

  const columns = [
    {
      header: 'User',
      accessor: (user: UserWithTenant) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
            <span className="text-primary-600 font-semibold">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div>
            <div className="font-medium text-gray-900">{user.name}</div>
            <div className="text-sm text-gray-500">{user.phone}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Email',
      accessor: (user: UserWithTenant) => (
        <span className="text-gray-600">{user.email || '-'}</span>
      ),
    },
    {
      header: 'Role',
      accessor: (user: UserWithTenant) => getRoleBadge(user.role),
    },
    {
      header: 'Tenant',
      accessor: (user: UserWithTenant) => (
        <span className="text-gray-600">{user.tenantName || '-'}</span>
      ),
    },
    {
      header: 'Status',
      accessor: (user: UserWithTenant) => (
        <Badge variant={user.isActive ? 'success' : 'danger'}>
          {user.isActive ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      header: '',
      accessor: (user: UserWithTenant) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(`/users/${user.id}`)}
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  if (loading && users.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle="Manage system users and their permissions"
        action={
          <Button onClick={() => navigate('/users/new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        }
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search users..."
          />
        </div>

        {filteredUsers.length === 0 ? (
          <EmptyState
            icon={<Users className="w-12 h-12" />}
            title="No users found"
            description={searchTerm ? 'Try adjusting your search' : 'Get started by adding your first user'}
            action={
              !searchTerm && (
                <Button onClick={() => navigate('/users/new')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add User
                </Button>
              )
            }
          />
        ) : (
          <>
            <Table columns={columns} data={filteredUsers} />
            {pagination.totalPages > 1 && (
              <div className="p-4 border-t border-gray-200">
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default UsersListPage;
