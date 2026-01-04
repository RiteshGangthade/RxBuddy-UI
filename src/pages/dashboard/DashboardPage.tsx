import { useAppSelector } from '../../app/hooks';
import { PageHeader } from '../../components/layout';
import { Card } from '../../components/common';
import { Users, CreditCard, Building2, Package } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useAppSelector((state) => state.auth);
  const isSuperAdmin = user?.role === 'SUPER_ADMIN';

  const stats = [
    {
      title: 'Active Customers',
      value: '1,234',
      icon: Users,
      change: '+12%',
      changeType: 'positive' as const,
    },
    {
      title: 'Loyalty Cards',
      value: '856',
      icon: CreditCard,
      change: '+8%',
      changeType: 'positive' as const,
    },
    {
      title: 'Total Points Issued',
      value: '45,230',
      icon: Package,
      change: '+23%',
      changeType: 'positive' as const,
    },
    ...(isSuperAdmin
      ? [
          {
            title: 'Active Tenants',
            value: '12',
            icon: Building2,
            change: '+2',
            changeType: 'positive' as const,
          },
        ]
      : []),
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`Welcome back, ${user?.name || 'User'}`}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                <span
                  className={`text-sm ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {stat.change} from last month
                </span>
              </div>
              <div className="p-3 bg-primary-50 rounded-lg">
                <stat.icon className="h-6 w-6 text-primary-600" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                  <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      New loyalty card created
                    </p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Points Overview</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Points Earned Today</span>
                <span className="font-semibold text-gray-900">1,250</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Points Redeemed Today</span>
                <span className="font-semibold text-gray-900">320</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Active Cards</span>
                <span className="font-semibold text-gray-900">856</span>
              </div>
              <div className="h-px bg-gray-200 my-2"></div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Net Points</span>
                <span className="font-bold text-primary-600">+930</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
