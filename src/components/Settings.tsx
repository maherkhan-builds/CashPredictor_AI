import { User, Bell, CreditCard, Shield, Info } from 'lucide-react';

export default function Settings() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-display font-bold text-[--color-emerald-deep]">Settings</h1>
      <p className="mt-2 text-gray-700">Configure your CashPredictor experience.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {/* Account Settings */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-3 text-[--color-emerald-deep]">
            <User size={24} />
            <h2 className="text-xl font-display font-semibold">Account</h2>
          </div>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Profile Information</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Change Password</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Connected Accounts</a></li>
          </ul>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-3 text-[--color-blue-royal]">
            <Bell size={24} />
            <h2 className="text-xl font-display font-semibold">Notifications</h2>
          </div>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Email Alerts</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Push Notifications</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Low Cash Month Warnings</a></li>
          </ul>
        </div>

        {/* Subscription / Billing */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-3 text-[--color-mint-soft]">
            <CreditCard size={24} />
            <h2 className="text-xl font-display font-semibold">Subscription</h2>
          </div>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Manage Plan (Free/Premium)</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Billing Information</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Payment History</a></li>
          </ul>
        </div>

        {/* Security & Privacy */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-3 text-[--color-amber-warm]">
            <Shield size={24} />
            <h2 className="text-xl font-display font-semibold">Security & Privacy</h2>
          </div>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Two-Factor Authentication</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Data Export</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* About */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-3 text-gray-600">
            <Info size={24} />
            <h2 className="text-xl font-display font-semibold">About</h2>
          </div>
          <ul className="mt-4 space-y-3 text-gray-700">
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Version: 1.0.0</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Help & Support</a></li>
            <li><a href="#" className="hover:text-[--color-blue-royal] transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
