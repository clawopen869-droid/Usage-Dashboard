import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, FileText, Users, Activity, RefreshCw } from 'lucide-react';
import { DashboardPage, RequestLogsPage, UserUsagePage, SystemStatusPage } from './pages';

function Sidebar() {
  const links = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/request-logs', icon: FileText, label: 'Request Logs' },
    { to: '/users', icon: Users, label: 'Users' },
    { to: '/system-status', icon: Activity, label: 'System Status' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="p-2 bg-blue-600 rounded-lg">
            <RefreshCw className="text-white" size={20} />
          </div>
          <span className="text-xl font-bold text-gray-800">API Monitor</span>
        </div>
        <nav className="space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              end={to === '/'}
            >
              <Icon size={20} />
              <span className="font-medium">{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}

function Header({ title }) {
  return (
    <header className="bg-white border-b border-gray-200 px-8 py-4">
      <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<><Header title="Dashboard Overview" /><DashboardPage /></>} />
            <Route path="/request-logs" element={<><Header title="Request Logs" /><RequestLogsPage /></>} />
            <Route path="/users" element={<><Header title="User Usage" /><UserUsagePage /></>} />
            <Route path="/system-status" element={<><Header title="System Status" /><SystemStatusPage /></>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
