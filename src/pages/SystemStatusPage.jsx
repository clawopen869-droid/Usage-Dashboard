import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Server, Activity, AlertTriangle, Clock } from 'lucide-react';
import mockData from '../services/mockData';

const statusColors = {
  operational: 'bg-green-500',
  degraded: 'bg-yellow-500',
  down: 'bg-red-500',
};

const statusTextColors = {
  operational: 'text-green-600',
  degraded: 'text-yellow-600',
  down: 'text-red-600',
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 shadow-lg rounded-lg border border-gray-200">
        <p className="text-sm text-gray-600">{new Date(label).toLocaleTimeString()}</p>
        <p className="text-sm font-semibold text-blue-600">Latency: {payload[0].value}ms</p>
        <p className="text-sm font-semibold text-red-600">Errors: {payload[1]?.value || 0}</p>
      </div>
    );
  }
  return null;
};

export default function SystemStatusPage() {
  const { serverStatus, apiLatency, errorRate, requestsPerMinute, statusHistory } = mockData.systemStatus;

  const chartData = statusHistory.map(item => ({
    ...item,
    time: new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  }));

  return (
    <div className="space-y-6">
      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Server Status</p>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${statusColors[serverStatus]}`}></span>
                <p className={`text-lg font-bold capitalize ${statusTextColors[serverStatus]}`}>{serverStatus}</p>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-gray-50">
              <Server size={24} className="text-gray-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">API Latency</p>
              <p className="text-2xl font-bold text-gray-800">{apiLatency}ms</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-50">
              <Clock size={24} className="text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Error Rate</p>
              <p className="text-2xl font-bold text-gray-800">{errorRate}%</p>
            </div>
            <div className="p-3 rounded-lg bg-red-50">
              <AlertTriangle size={24} className="text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Requests/Min</p>
              <p className="text-2xl font-bold text-gray-800">{requestsPerMinute}</p>
            </div>
            <div className="p-3 rounded-lg bg-green-50">
              <Activity size={24} className="text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Latency Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">System Performance</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="#94a3b8" />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} stroke="#94a3b8" label={{ value: 'Latency (ms)', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle', fill: '#94a3b8' } }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} stroke="#94a3b8" label={{ value: 'Errors', angle: 90, position: 'insideRight', style: { textAnchor: 'middle', fill: '#94a3b8' } }} />
            <Tooltip content={<CustomTooltip />} />
            <Line yAxisId="left" type="monotone" dataKey="latency" stroke="#3b82f6" strokeWidth={2} dot={false} name="Latency" />
            <Line yAxisId="right" type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} dot={false} name="Errors" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Simple Gauges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">CPU Usage</h4>
          <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-blue-500" style={{ width: '45%' }}></div>
          </div>
          <p className="text-right text-sm text-gray-600 mt-2">45%</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">Memory Usage</h4>
          <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-purple-500" style={{ width: '62%' }}></div>
          </div>
          <p className="text-right text-sm text-gray-600 mt-2">62%</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h4 className="text-sm font-semibold text-gray-600 mb-4">Disk I/O</h4>
          <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
            <div className="absolute left-0 top-0 h-full bg-green-500" style={{ width: '28%' }}></div>
          </div>
          <p className="text-right text-sm text-gray-600 mt-2">28%</p>
        </div>
      </div>
    </div>
  );
}
