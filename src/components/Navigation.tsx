import { NavLink } from 'react-router-dom';
import { Home, TrendingUp, PiggyBank, BarChart2, FileText, Settings } from 'lucide-react';

export default function Navigation() {
  const navItems = [
    { name: 'Dashboard', icon: Home, path: '/' },
    { name: 'Forecast', icon: TrendingUp, path: '/forecast' },
    { name: 'Savings', icon: PiggyBank, path: '/savings' },
    { name: 'Insights', icon: BarChart2, path: '/insights' },
    { name: 'Invoice', icon: FileText, path: '/invoice' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <nav className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <NavLink to="/" className="text-2xl font-display font-bold text-[--color-emerald-deep]">
          CashPredictor
        </NavLink>
        <div className="flex space-x-6">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-2 text-gray-600 hover:text-[--color-emerald-deep] transition-colors
                ${isActive ? 'text-[--color-emerald-deep] font-medium' : ''}`
              }
            >
              <item.icon size={20} />
              <span className="hidden md:inline">{item.name}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}
