// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Home, Users, Calendar, User } from 'lucide-react';

export function TabBar({
  activeTab,
  onTabChange
}) {
  const tabs = [{
    id: 'home',
    icon: Home,
    label: '首页'
  }, {
    id: 'clubs',
    icon: Users,
    label: '跑团'
  }, {
    id: 'activities',
    icon: Calendar,
    label: '活动'
  }, {
    id: 'profile',
    icon: User,
    label: '我的'
  }];
  return <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="flex justify-around items-center h-16">
        {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return <button key={tab.id} onClick={() => onTabChange(tab.id)} className={`flex flex-col items-center justify-center flex-1 py-2 ${isActive ? 'text-green-600' : 'text-gray-500'}`}>
              <Icon size={24} className={isActive ? 'fill-green-100' : ''} />
              <span className="text-xs mt-1">{tab.label}</span>
            </button>;
      })}
      </div>
    </div>;
}