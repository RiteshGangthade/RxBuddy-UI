import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Building2, MoreVertical } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchTenants } from '../../features/tenant/tenantSlice';
import { PageHeader } from '../../components/layout';
import { Button, Table, Pagination, Badge, SearchInput, Spinner, EmptyState } from '../../components/common';
import type { Tenant } from '../../features/tenant/tenantTypes';

const TenantsListPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { tenants, loading, pagination } = useAppSelector((state) => state.tenant);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    dispatch(fetchTenants({ page: 0, size: 20 }));
  }, [dispatch]);

  const handlePageChange = (page: number) => {
    dispatch(fetchTenants({ page, size: pagination.size }));
  };

  const filteredTenants = tenants.filter(
    (tenant) =>
      tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tenant.phone.includes(searchTerm)
  );

  const columns = [
    {
      header: 'Tenant',
      accessor: (tenant: Tenant) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center">
            <Building2 className="w-5 h-5 text-primary-600" />
          </div>
          <div>
            <div className="font-medium text-gray-900">{tenant.name}</div>
            <div className="text-sm text-gray-500">{tenant.code}</div>
          </div>
        </div>
      ),
    },
    {
      header: 'Contact',
      accessor: (tenant: Tenant) => (
        <div>
          <div className="text-gray-900">{tenant.phone}</div>
          <div className="text-sm text-gray-500">{tenant.email || '-'}</div>
        </div>
      ),
    },
    {
      header: 'Plan',
      accessor: (tenant: Tenant) => (
        <Badge variant="info">{tenant.planName || 'No Plan'}</Badge>
      ),
    },
    {
      header: 'Status',
      accessor: (tenant: Tenant) => (
        <Badge variant={tenant.isActive ? 'success' : 'danger'}>
          {tenant.isActive ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      header: 'Location',
      accessor: (tenant: Tenant) => (
        <div className="text-gray-600">
          {[tenant.city, tenant.state].filter(Boolean).join(', ') || '-'}
        </div>
      ),
    },
    {
      header: '',
      accessor: (tenant: Tenant) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(`/tenants/${tenant.id}`)}
        >
          <MoreVertical className="w-4 h-4" />
        </Button>
      ),
    },
  ];

  if (loading && tenants.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Tenants"
        subtitle="Manage pharmacy tenants and their configurations"
        action={
          <Button onClick={() => navigate('/tenants/new')}>
            <Plus className="w-4 h-4 mr-2" />
            Add Tenant
          </Button>
        }
      />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <SearchInput
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search tenants..."
          />
        </div>

        {filteredTenants.length === 0 ? (
          <EmptyState
            icon={<Building2 className="w-12 h-12" />}
            title="No tenants found"
            description={searchTerm ? 'Try adjusting your search' : 'Get started by adding your first tenant'}
            action={
              !searchTerm && (
                <Button onClick={() => navigate('/tenants/new')}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Tenant
                </Button>
              )
            }
          />
        ) : (
          <>
            <Table columns={columns} data={filteredTenants} />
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

export default TenantsListPage;
