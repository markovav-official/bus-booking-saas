import React from 'react';
import { User, Phone, Calendar, Edit, LogOut, Car, ChevronRight } from 'lucide-react';
import { Button } from '../common/Button';

interface ProfileScreenProps {
  user: {
    fullName: string;
    phone: string;
    dateOfBirth: string;
    balance: number;
    isDriver?: boolean;
  };
  onLogout: () => void;
  onSwitchToDriver?: () => void;
}

export function ProfileScreen({ user, onLogout, onSwitchToDriver }: ProfileScreenProps) {
  const formattedDOB = new Date(user.dateOfBirth).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-gradient-to-b from-blue-600 to-blue-700 px-6 pt-12 pb-8">
        <div className="flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
            <User size={48} className="text-blue-600" />
          </div>
          <h1 className="text-white mb-1">{user.fullName}</h1>
          <p className="text-blue-100">{user.phone}</p>
        </div>
      </div>

      <div className="p-4 space-y-4 -mt-6">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Account Balance</span>
            <span className="text-blue-600">View Transactions</span>
          </div>
          <div className="text-gray-900">${user.balance.toFixed(2)}</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <h2 className="text-gray-900 px-6 py-4 border-b border-gray-200">
            Personal Information
          </h2>
          
          <div className="divide-y divide-gray-200">
            <InfoRow icon={<User size={20} />} label="Full Name" value={user.fullName} />
            <InfoRow icon={<Phone size={20} />} label="Phone Number" value={user.phone} />
            <InfoRow icon={<Calendar size={20} />} label="Date of Birth" value={formattedDOB} />
          </div>

          <div className="p-4">
            <Button variant="secondary" fullWidth>
              <Edit size={20} />
              Edit Profile
            </Button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <h2 className="text-gray-900 px-6 py-4 border-b border-gray-200">
            Options
          </h2>
          
          <button
            onClick={onSwitchToDriver}
            disabled={!onSwitchToDriver}
            className={`w-full px-6 py-4 flex items-center justify-between transition-colors border-b border-gray-200 ${
              onSwitchToDriver ? 'hover:bg-gray-50' : 'opacity-50 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 rounded-lg">
                <Car size={20} className="text-orange-600" />
              </div>
              <div className="text-left">
                <div className="text-gray-900">Switch to Driver Mode</div>
                <div className="text-gray-500">{onSwitchToDriver ? 'Tap to switch' : 'Coming soon'}</div>
              </div>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>

          <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                </svg>
              </div>
              <div className="text-gray-900">Help & Support</div>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>

          <button className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 rounded-lg">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"></circle>
                  <path d="M12 1v6m0 6v6m-9-9h6m6 0h6"></path>
                </svg>
              </div>
              <div className="text-gray-900">Settings</div>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>

        <div className="pt-4">
          <Button variant="danger" fullWidth size="lg" onClick={onLogout}>
            <LogOut size={20} />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="px-6 py-4 flex items-center gap-3">
      <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
        {icon}
      </div>
      <div className="flex-1">
        <div className="text-gray-500">{label}</div>
        <div className="text-gray-900">{value}</div>
      </div>
    </div>
  );
}