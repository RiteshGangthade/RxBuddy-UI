import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Save } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchTenantById, createTenant, updateTenant, fetchPlans } from '../../features/tenant/tenantSlice';
import { PageHeader } from '../../components/layout';
import { Button, Input, Select, Card, CardHeader, Spinner } from '../../components/common';
import type { CreateTenantRequest } from '../../features/tenant/tenantTypes';

const TenantFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { selectedTenant, plans, loading } = useAppSelector((state) => state.tenant);
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState<CreateTenantRequest>({
    name: '',
    businessName: '',
    phone: '',
    email: '',
    gstNumber: '',
    drugLicenseNumber: '',
    panNumber: '',
    addressLine: '',
    city: '',
    state: '',
    pincode: '',
    planCode: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    dispatch(fetchPlans());
    if (id) {
      dispatch(fetchTenantById(Number(id)));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (isEdit && selectedTenant) {
      setFormData({
        name: selectedTenant.name,
        businessName: selectedTenant.businessName || '',
        phone: selectedTenant.phone,
        email: selectedTenant.email || '',
        gstNumber: selectedTenant.gstNumber || '',
        drugLicenseNumber: selectedTenant.drugLicenseNumber || '',
        panNumber: selectedTenant.panNumber || '',
        addressLine: selectedTenant.addressLine || '',
        city: selectedTenant.city || '',
        state: selectedTenant.state || '',
        pincode: selectedTenant.pincode || '',
        planCode: selectedTenant.planCode || '',
      });
    }
  }, [isEdit, selectedTenant]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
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

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isEdit && id) {
        await dispatch(updateTenant({ id: Number(id), data: formData })).unwrap();
      } else {
        await dispatch(createTenant(formData)).unwrap();
      }
      navigate('/tenants');
    } catch (error) {
      console.error('Failed to save tenant:', error);
    }
  };

  if (loading && isEdit) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  const planOptions = [
    { value: '', label: 'Select a plan' },
    ...plans.map((plan) => ({
      value: plan.code,
      label: `${plan.name} - ₹${plan.monthlyPrice}/month`,
    })),
  ];

  return (
    <div>
      <PageHeader
        title={isEdit ? 'Edit Tenant' : 'Add New Tenant'}
        subtitle={isEdit ? `Editing ${selectedTenant?.name}` : 'Create a new pharmacy tenant'}
        action={
          <Button variant="secondary" onClick={() => navigate('/tenants')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        }
      />

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Basic Info */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Basic Information</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              <Input
                label="Pharmacy Name *"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={errors.name}
                placeholder="Enter pharmacy name"
              />
              <Input
                label="Business Name"
                name="businessName"
                value={formData.businessName}
                onChange={handleChange}
                placeholder="Legal business name"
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
              <Input
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                placeholder="email@example.com"
              />
              <Select
                label="Plan"
                name="planCode"
                value={formData.planCode}
                onChange={handleChange}
                options={planOptions}
              />
            </div>
          </Card>

          {/* Registration Details */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Registration Details</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              <Input
                label="GST Number"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                placeholder="GSTIN"
              />
              <Input
                label="Drug License Number"
                name="drugLicenseNumber"
                value={formData.drugLicenseNumber}
                onChange={handleChange}
                placeholder="Drug license number"
              />
              <Input
                label="PAN Number"
                name="panNumber"
                value={formData.panNumber}
                onChange={handleChange}
                placeholder="PAN number"
              />
            </div>
          </Card>

          {/* Address */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <h3 className="text-lg font-semibold">Address</h3>
            </CardHeader>
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Input
                  label="Address Line"
                  name="addressLine"
                  value={formData.addressLine}
                  onChange={handleChange}
                  placeholder="Street address"
                />
              </div>
              <Input
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="City"
              />
              <Input
                label="State"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="State"
              />
              <Input
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                placeholder="Pincode"
              />
            </div>
          </Card>
        </div>

        {/* Submit */}
        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => navigate('/tenants')}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            <Save className="w-4 h-4 mr-2" />
            {loading ? 'Saving...' : isEdit ? 'Update Tenant' : 'Create Tenant'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default TenantFormPage;
