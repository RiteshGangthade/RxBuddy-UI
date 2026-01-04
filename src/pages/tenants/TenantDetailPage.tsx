import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, Mail, MapPin, Calendar, Package } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchTenantById, fetchTenantModules, enableModule, disableModule } from '../../features/tenant/tenantSlice';
import { PageHeader } from '../../components/layout';
import { Button, Card, CardHeader, Badge, Spinner, Modal } from '../../components/common';
import type { TenantModule } from '../../features/tenant/tenantTypes';

const TenantDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedTenant, tenantModules, loading } = useAppSelector((state) => state.tenant);
  const [moduleModal, setModuleModal] = useState<{ open: boolean; module: TenantModule | null; action: 'enable' | 'disable' }>({
    open: false,
    module: null,
    action: 'enable',
  });
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (id) {
      dispatch(fetchTenantById(Number(id)));
      dispatch(fetchTenantModules(Number(id)));
    }
  }, [dispatch, id]);

  const handleModuleToggle = (module: TenantModule) => {
    setModuleModal({
      open: true,
      module,
      action: module.isEnabled ? 'disable' : 'enable',
    });
  };

  const confirmModuleToggle = async () => {
    if (!moduleModal.module || !id) return;

    const moduleId = tenantModules?.modules.findIndex(m => m.code === moduleModal.module?.code);
    if (moduleId === undefined || moduleId === -1) return;

    if (moduleModal.action === 'enable') {
      await dispatch(enableModule({ tenantId: Number(id), moduleId: moduleId + 1, notes }));
    } else {
      await dispatch(disableModule({ tenantId: Number(id), moduleId: moduleId + 1, notes }));
    }

    dispatch(fetchTenantModules(Number(id)));
    setModuleModal({ open: false, module: null, action: 'enable' });
    setNotes('');
  };

  if (loading || !selectedTenant) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title={selectedTenant.name}
        subtitle={`Tenant Code: ${selectedTenant.code}`}
        action={
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => navigate('/tenants')}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <Button onClick={() => navigate(`/tenants/${id}/edit`)}>
              Edit Tenant
            </Button>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tenant Info */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Tenant Information</h3>
            </CardHeader>
            <div className="p-6 grid grid-cols-2 gap-6">
              <div>
                <label className="text-sm text-gray-500">Business Name</label>
                <p className="font-medium">{selectedTenant.businessName || selectedTenant.name}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Status</label>
                <p>
                  <Badge variant={selectedTenant.isActive ? 'success' : 'danger'}>
                    {selectedTenant.isActive ? 'Active' : 'Inactive'}
                  </Badge>
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Phone</label>
                <p className="font-medium flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  {selectedTenant.phone}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Email</label>
                <p className="font-medium flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  {selectedTenant.email || '-'}
                </p>
              </div>
              <div className="col-span-2">
                <label className="text-sm text-gray-500">Address</label>
                <p className="font-medium flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  {[selectedTenant.addressLine, selectedTenant.city, selectedTenant.state, selectedTenant.pincode]
                    .filter(Boolean)
                    .join(', ') || '-'}
                </p>
              </div>
              <div>
                <label className="text-sm text-gray-500">GST Number</label>
                <p className="font-medium">{selectedTenant.gstNumber || '-'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Drug License</label>
                <p className="font-medium">{selectedTenant.drugLicenseNumber || '-'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Created</label>
                <p className="font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  {new Date(selectedTenant.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </Card>

          {/* Modules */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Enabled Modules</h3>
            </CardHeader>
            <div className="p-6">
              {tenantModules?.modules && tenantModules.modules.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tenantModules.modules.map((module) => (
                    <div
                      key={module.code}
                      className={`p-4 rounded-lg border-2 ${
                        module.isEnabled
                          ? 'border-primary-200 bg-primary-50'
                          : 'border-gray-200 bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Package className={`w-5 h-5 ${module.isEnabled ? 'text-primary-600' : 'text-gray-400'}`} />
                          <div>
                            <p className="font-medium">{module.name}</p>
                            <p className="text-sm text-gray-500">{module.code}</p>
                          </div>
                        </div>
                        {!module.isCore && (
                          <Button
                            variant={module.isEnabled ? 'danger' : 'primary'}
                            size="sm"
                            onClick={() => handleModuleToggle(module)}
                          >
                            {module.isEnabled ? 'Disable' : 'Enable'}
                          </Button>
                        )}
                        {module.isCore && (
                          <Badge variant="secondary">Core</Badge>
                        )}
                      </div>
                      {module.source && (
                        <p className="text-xs text-gray-400 mt-2">Source: {module.source}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No modules configured</p>
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Subscription</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm text-gray-500">Current Plan</label>
                <p className="font-medium text-lg">{selectedTenant.planName || 'No Plan'}</p>
              </div>
              <div>
                <label className="text-sm text-gray-500">Status</label>
                <p>
                  <Badge variant={selectedTenant.subscriptionStatus === 'ACTIVE' ? 'success' : 'warning'}>
                    {selectedTenant.subscriptionStatus || 'N/A'}
                  </Badge>
                </p>
              </div>
              <Button variant="outline" fullWidth>
                Change Plan
              </Button>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Quick Actions</h3>
            </CardHeader>
            <div className="p-6 space-y-3">
              <Button variant="outline" fullWidth>
                View Users
              </Button>
              <Button variant="outline" fullWidth>
                View Activity Log
              </Button>
              <Button variant="danger" fullWidth>
                {selectedTenant.isActive ? 'Deactivate Tenant' : 'Activate Tenant'}
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Module Toggle Modal */}
      <Modal
        isOpen={moduleModal.open}
        onClose={() => setModuleModal({ open: false, module: null, action: 'enable' })}
        title={`${moduleModal.action === 'enable' ? 'Enable' : 'Disable'} Module`}
        size="sm"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Are you sure you want to {moduleModal.action} the module "{moduleModal.module?.name}"?
          </p>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
              rows={3}
              placeholder="Add any notes..."
            />
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              fullWidth
              onClick={() => setModuleModal({ open: false, module: null, action: 'enable' })}
            >
              Cancel
            </Button>
            <Button
              variant={moduleModal.action === 'disable' ? 'danger' : 'primary'}
              fullWidth
              onClick={confirmModuleToggle}
            >
              {moduleModal.action === 'enable' ? 'Enable' : 'Disable'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TenantDetailPage;
