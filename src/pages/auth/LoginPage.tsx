import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pill, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { login, loginWithTenant, clearError } from '../../features/auth/authSlice';
import { Button, Input, Spinner } from '../../components/common';
import type { TenantOption } from '../../features/auth/authTypes';

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { loading, error, requiresTenantSelection, tenantOptions } = useAppSelector(
    (state) => state.auth
  );

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedTenant, setSelectedTenant] = useState<TenantOption | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    dispatch(clearError());

    if (requiresTenantSelection && selectedTenant) {
      const result = await dispatch(
        loginWithTenant({ phone, password, tenantId: selectedTenant.id })
      );
      if (loginWithTenant.fulfilled.match(result)) {
        navigate('/dashboard');
      }
    } else {
      const result = await dispatch(login({ phone, password }));
      if (login.fulfilled.match(result)) {
        if (!result.payload.tenants || result.payload.tenants.length <= 1) {
          navigate('/dashboard');
        }
      }
    }
  };

  const handleTenantSelect = (tenant: TenantOption) => {
    setSelectedTenant(tenant);
  };

  const handleBackToLogin = () => {
    setSelectedTenant(null);
    dispatch(clearError());
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo & Title */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-full bg-primary-600">
            <Pill className="h-10 w-10 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-bold text-gray-900">RxBuddy</h2>
          <p className="mt-2 text-sm text-gray-600">
            {requiresTenantSelection
              ? 'Select your organization'
              : 'Sign in to your account'}
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-white py-8 px-6 shadow-lg rounded-xl">
          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Tenant Selection */}
          {requiresTenantSelection ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 text-center mb-4">
                You have access to multiple organizations. Please select one to continue:
              </p>
              <div className="space-y-3">
                {tenantOptions.map((tenant) => (
                  <button
                    key={tenant.id}
                    type="button"
                    onClick={() => handleTenantSelect(tenant)}
                    className={`w-full p-4 border-2 rounded-lg text-left transition-all ${
                      selectedTenant?.id === tenant.id
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:border-primary-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium text-gray-900">{tenant.name}</div>
                    <div className="text-sm text-gray-500 mt-1">
                      Role: {tenant.roleName} | Code: {tenant.code}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleBackToLogin}
                  className="flex-1"
                >
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!selectedTenant || loading}
                  className="flex-1"
                >
                  {loading ? <Spinner size="sm" /> : 'Continue'}
                </Button>
              </div>
            </div>
          ) : (
            /* Login Form */
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
                autoComplete="tel"
              />

              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-9 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>

              <Button
                type="submit"
                fullWidth
                disabled={loading || !phone || !password}
              >
                {loading ? <Spinner size="sm" /> : 'Sign In'}
              </Button>
            </form>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500">
          Pharmacy Management System v1.0
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
