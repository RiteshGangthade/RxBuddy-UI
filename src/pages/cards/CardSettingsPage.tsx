import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, Settings, ToggleLeft, ToggleRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { fetchConfiguration, updateConfiguration, enableCardSystem, disableCardSystem } from '../../features/card/cardSlice';
import { PageHeader } from '../../components/layout';
import { Button, Input, Card, CardHeader, Spinner } from '../../components/common';

const CardSettingsPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { configuration, loading } = useAppSelector((state) => state.card);

  const [formData, setFormData] = useState({
    pointsPerRupee: 1,
    pointValueInRupees: 0.25,
    minRedemptionPoints: 100,
    maxRedemptionPercentage: 50,
    pointsExpiryMonths: 12,
    referralBonusPoints: 50,
    referrerBonusPoints: 25,
    referralBonusPercentage: 5,
  });

  useEffect(() => {
    dispatch(fetchConfiguration());
  }, [dispatch]);

  useEffect(() => {
    if (configuration) {
      setFormData({
        pointsPerRupee: configuration.pointsPerRupee,
        pointValueInRupees: configuration.pointValueInRupees,
        minRedemptionPoints: configuration.minRedemptionPoints,
        maxRedemptionPercentage: configuration.maxRedemptionPercentage,
        pointsExpiryMonths: configuration.pointsExpiryMonths,
        referralBonusPoints: configuration.referralBonusPoints,
        referrerBonusPoints: configuration.referrerBonusPoints,
        referralBonusPercentage: configuration.referralBonusPercentage,
      });
    }
  }, [configuration]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: parseFloat(value) || 0 }));
  };

  const handleToggleSystem = async () => {
    if (configuration?.isEnabled) {
      await dispatch(disableCardSystem());
    } else {
      await dispatch(enableCardSystem());
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await dispatch(updateConfiguration(formData));
  };

  if (loading && !configuration) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Loyalty Card Settings"
        subtitle="Configure points earning, redemption, and referral rules"
        action={
          <Button variant="secondary" onClick={() => navigate('/cards')}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        }
      />

      {/* System Status */}
      <Card className="mb-6">
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-lg ${configuration?.isEnabled ? 'bg-green-100' : 'bg-gray-100'}`}>
              <Settings className={`w-6 h-6 ${configuration?.isEnabled ? 'text-green-600' : 'text-gray-400'}`} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Loyalty Card System</h3>
              <p className="text-sm text-gray-500">
                {configuration?.isEnabled
                  ? 'The loyalty card system is currently active'
                  : 'The loyalty card system is currently disabled'}
              </p>
            </div>
          </div>
          <Button
            variant={configuration?.isEnabled ? 'danger' : 'primary'}
            onClick={handleToggleSystem}
          >
            {configuration?.isEnabled ? (
              <>
                <ToggleRight className="w-4 h-4 mr-2" />
                Disable System
              </>
            ) : (
              <>
                <ToggleLeft className="w-4 h-4 mr-2" />
                Enable System
              </>
            )}
          </Button>
        </div>
      </Card>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Points Earning */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Points Earning</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              <Input
                label="Points Per Rupee"
                name="pointsPerRupee"
                type="number"
                step="0.1"
                value={formData.pointsPerRupee}
                onChange={handleChange}
                helperText="Points earned per ₹1 spent"
              />
              <Input
                label="Point Value (in Rupees)"
                name="pointValueInRupees"
                type="number"
                step="0.01"
                value={formData.pointValueInRupees}
                onChange={handleChange}
                helperText="Value of 1 point in ₹"
              />
              <Input
                label="Points Expiry (Months)"
                name="pointsExpiryMonths"
                type="number"
                value={formData.pointsExpiryMonths}
                onChange={handleChange}
                helperText="0 = No expiry"
              />
            </div>
          </Card>

          {/* Points Redemption */}
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">Points Redemption</h3>
            </CardHeader>
            <div className="p-6 space-y-4">
              <Input
                label="Minimum Redemption Points"
                name="minRedemptionPoints"
                type="number"
                value={formData.minRedemptionPoints}
                onChange={handleChange}
                helperText="Minimum points required to redeem"
              />
              <Input
                label="Max Redemption Percentage"
                name="maxRedemptionPercentage"
                type="number"
                max="100"
                value={formData.maxRedemptionPercentage}
                onChange={handleChange}
                helperText="Maximum % of bill payable by points"
              />
            </div>
          </Card>

          {/* Referral Settings */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <h3 className="text-lg font-semibold">Referral Program</h3>
            </CardHeader>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="New Customer Bonus Points"
                name="referralBonusPoints"
                type="number"
                value={formData.referralBonusPoints}
                onChange={handleChange}
                helperText="Points given to new referred customer"
              />
              <Input
                label="Referrer Bonus Points"
                name="referrerBonusPoints"
                type="number"
                value={formData.referrerBonusPoints}
                onChange={handleChange}
                helperText="Points given to referrer"
              />
              <Input
                label="Referral Bonus Percentage"
                name="referralBonusPercentage"
                type="number"
                max="100"
                value={formData.referralBonusPercentage}
                onChange={handleChange}
                helperText="% of referee's purchases credited to referrer"
              />
            </div>
          </Card>
        </div>

        <div className="mt-6 flex justify-end">
          <Button type="submit" disabled={loading}>
            <Save className="w-4 h-4 mr-2" />
            {loading ? 'Saving...' : 'Save Settings'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default CardSettingsPage;
