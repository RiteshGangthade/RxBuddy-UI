import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, CreditCard } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { createCard } from '../../features/card/cardSlice';
import { PageHeader } from '../../components/layout';
import { Button, Input, Select, Card, CardHeader } from '../../components/common';
import type { CreateCardRequest } from '../../features/card/cardTypes';

const CardFormPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.card);

  const [formData, setFormData] = useState<CreateCardRequest>({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    cardType: 'STANDARD',
    referrerCardNumber: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required';
    }
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.customerPhone)) {
      newErrors.customerPhone = 'Phone must be 10 digits';
    }
    if (formData.customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
      newErrors.customerEmail = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const result = await dispatch(createCard(formData)).unwrap();
      navigate(`/cards/${result.id}`);
    } catch (error) {
      console.error('Failed to create card:', error);
    }
  };

  const cardTypeOptions = [
    { value: 'STANDARD', label: 'Standard' },
    { value: 'PREMIUM', label: 'Premium' },
    { value: 'VIP', label: 'VIP' },
  ];

  return (
    <div>
      <PageHeader
        title="Create New Loyalty Card"
        subtitle="Enroll a new customer in the loyalty program"
        action={
          <Button variant="secondary" onClick={() => navigate('/cards')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        }
      />

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Customer Information
                </h3>
              </CardHeader>
              <div className="p-6 space-y-4">
                <Input
                  label="Customer Name *"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  error={errors.customerName}
                  placeholder="Enter customer's full name"
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number *"
                    name="customerPhone"
                    type="tel"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    error={errors.customerPhone}
                    placeholder="10-digit phone number"
                  />
                  <Input
                    label="Email (Optional)"
                    name="customerEmail"
                    type="email"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    error={errors.customerEmail}
                    placeholder="email@example.com"
                  />
                </div>
                <Select
                  label="Card Type"
                  name="cardType"
                  value={formData.cardType}
                  onChange={handleChange}
                  options={cardTypeOptions}
                />
                <Input
                  label="Referrer Card Number (Optional)"
                  name="referrerCardNumber"
                  value={formData.referrerCardNumber}
                  onChange={handleChange}
                  placeholder="Enter referrer's card number if applicable"
                />
              </div>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold">Card Preview</h3>
              </CardHeader>
              <div className="p-6">
                <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-xl p-5 text-white aspect-[1.6/1]">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <p className="text-primary-200 text-xs">Loyalty Card</p>
                      <p className="text-lg font-bold tracking-wider">XXXX-XXXX-XXXX</p>
                    </div>
                    <CreditCard className="w-8 h-8 text-primary-200" />
                  </div>
                  <div className="mt-auto">
                    <p className="text-primary-200 text-xs">CARD HOLDER</p>
                    <p className="font-semibold truncate">
                      {formData.customerName || 'Customer Name'}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-4 text-center">
                  Card number will be auto-generated
                </p>
              </div>
            </Card>

            <Card className="mt-6">
              <CardHeader>
                <h3 className="text-lg font-semibold">Card Benefits</h3>
              </CardHeader>
              <div className="p-6 space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary-500" />
                  <span>Earn points on every purchase</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary-500" />
                  <span>Redeem points for discounts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary-500" />
                  <span>Referral bonuses</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary-500" />
                  <span>Exclusive member offers</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => navigate('/cards')}>
            Cancel
          </Button>
          <Button type="submit" disabled={loading}>
            <Save className="w-4 h-4 mr-2" />
            {loading ? 'Creating...' : 'Create Card'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CardFormPage;
