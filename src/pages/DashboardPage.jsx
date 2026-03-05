import { Activity, Users, Zap, DollarSign } from 'lucide-react';
import { APIRequestsChart, TokenUsageChart, UsageDistributionChart } from '../components/charts';
import mockData from '../services/mockData';

const metrics = [
  { label: 'Total API Requests', value: mockData.dashboardMetrics.totalRequests.toLocaleString(), icon: Activity, color: 'blue' },
  { label: 'Total Tokens Used', value: mockData.dashboardMetrics.totalTokens.toLocaleString(), icon: Zap, color: 'purple' },
  { label: 'Estimated Cost', value: `$${mockData.dashboardMetrics.estimatedCost}`, icon: DollarSign, color: 'green' },
  { label: 'Active Users', value: mockData.dashboardMetrics.activeUsers, icon: Users, color: 'orange' },
];

const colorClasses = {
  blue: 'bg-blue-50 text-blue-600',
  purple: 'bg-purple-50 text-purple-600',
  green: 'bg-green-50 text-green-600',
  orange: 'bg-orange-50 text-orange-600',
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800">{metric.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${colorClasses[metric.color]}`}>
                <metric.icon size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <APIRequestsChart data={mockData.apiRequestsOverTime} />
        <TokenUsageChart data={mockData.tokenUsagePerModel} />
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1">
        <UsageDistributionChart data={mockData.usageDistribution} />
      </div>
    </div>
  );
}
