import React from 'react';
import { Home, Calendar, User } from 'lucide-react';

interface BottomTabBarProps {
  activeTab: 'home' | 'bookings' | 'profile';
  onTabChange: (tab: 'home' | 'bookings' | 'profile') => void;
}

export function BottomTabBar({ activeTab, onTabChange }: BottomTabBarProps) {
  const tabs = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'bookings' as const, label: 'Bookings', icon: Calendar },
    { id: 'profile' as const, label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-inset-bottom">
      <div className="mx-auto max-w-md">
        <div className="flex items-center justify-around px-2 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex flex-col items-center justify-center gap-1 px-6 py-2 rounded-lg
                  transition-all duration-200 min-w-[72px]
                  ${isActive ? 'text-blue-600' : 'text-gray-500'}
                  active:scale-95
                `}
              >
                <Icon 
                  size={24} 
                  strokeWidth={isActive ? 2.5 : 2}
                  className={isActive ? 'text-blue-600' : 'text-gray-500'}
                />
                <span className={isActive ? '' : ''}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
