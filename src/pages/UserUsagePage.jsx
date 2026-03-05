import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import mockData from '../services/mockData';

export default function UserUsagePage() {
  const [expandedUser, setExpandedUser] = useState(null);

  const toggleExpand = (userId) => {
    setExpandedUser(expandedUser === userId ? null : userId);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3"></th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">User ID</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Name</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Total Requests</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Tokens Used</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Cost</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mockData.userUsage.map((user) => (
                <>
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <button
                        onClick={() => toggleExpand(user.id)}
                        className="p-1 rounded hover:bg-gray-100"
                      >
                        {expandedUser === user.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{user.id}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.totalRequests.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{user.tokensUsed.toLocaleString()}</td>
                    <td className="px-4 py-3 text-sm text-green-600 font-medium">${user.cost.toFixed(2)}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {new Date(user.lastActive).toLocaleDateString()}
                    </td>
                  </tr>
                  {expandedUser === user.id && (
                    <tr>
                      <td colSpan={7} className="px-4 py-4 bg-gray-50">
                        <div className="ml-8">
                          <h4 className="text-sm font-semibold text-gray-800 mb-3">Request History</h4>
                          <div className="overflow-x-auto">
                            <table className="w-full bg-white rounded-lg border border-gray-200">
                              <thead className="bg-gray-100 border-b border-gray-200">
                                <tr>
                                  <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Timestamp</th>
                                  <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Endpoint</th>
                                  <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Model</th>
                                  <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Tokens</th>
                                  <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Cost</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-gray-100">
                                {user.requestHistory.slice(0, 5).map((log, idx) => (
                                  <tr key={idx}>
                                    <td className="px-3 py-2 text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</td>
                                    <td className="px-3 py-2 text-xs text-gray-500 font-mono">{log.endpoint}</td>
                                    <td className="px-3 py-2 text-xs text-gray-500">{log.model}</td>
                                    <td className="px-3 py-2 text-xs text-gray-500">{log.tokensUsed}</td>
                                    <td className="px-3 py-2 text-xs text-green-600">${log.cost.toFixed(4)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
