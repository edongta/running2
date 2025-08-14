// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Settings, ChevronRight, Trophy, Target, Calendar, MapPin } from 'lucide-react';

import { TabBar } from '@/components/TabBar';
export default function Profile(props) {
  const {
    $w
  } = props;
  const [activeTab, setActiveTab] = useState('profile');
  const userData = {
    name: '跑者小明',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    level: 'Lv.5 资深跑者',
    totalDistance: 342.5,
    totalRuns: 87,
    longestDistance: 21.1,
    bestPace: '4\'50"'
  };
  const achievements = [{
    id: 1,
    name: '初跑者',
    icon: '🏃‍♂️',
    unlocked: true
  }, {
    id: 2,
    name: '10公里达人',
    icon: '🎯',
    unlocked: true
  }, {
    id: 3,
    name: '半马完赛',
    icon: '🏅',
    unlocked: true
  }, {
    id: 4,
    name: '全马挑战',
    icon: '🏆',
    unlocked: false
  }];
  const recentActivities = [{
    id: 1,
    date: '今天',
    distance: 5.2,
    pace: '5\'30"',
    location: '滨江公园'
  }, {
    id: 2,
    date: '昨天',
    distance: 8.1,
    pace: '5\'45"',
    location: '市中心'
  }, {
    id: 3,
    date: '前天',
    distance: 10.5,
    pace: '5\'20"',
    location: '环湖路'
  }];
  const handleTabChange = tabId => {
    setActiveTab(tabId);
    if (tabId !== 'profile') {
      $w.utils.navigateTo({
        pageId: tabId
      });
    }
  };
  return <div className="min-h-screen bg-gray-50 pb-20">
      {/* 个人资料头部 */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 pt-12 pb-8">
        <div className="px-4 text-center text-white">
          <img src={userData.avatar} alt="头像" className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-white" />
          <h2 className="text-xl font-bold">{userData.name}</h2>
          <p className="text-green-100 mt-1">{userData.level}</p>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="grid grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">{userData.totalDistance}</div>
              <div className="text-xs text-gray-600">总里程(km)</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{userData.totalRuns}</div>
              <div className="text-xs text-gray-600">跑步次数</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{userData.longestDistance}</div>
              <div className="text-xs text-gray-600">最长距离(km)</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{userData.bestPace}</div>
              <div className="text-xs text-gray-600">最佳配速</div>
            </div>
          </div>
        </div>
      </div>

      {/* 成就徽章 */}
      <div className="px-4 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">我的成就</h3>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="grid grid-cols-4 gap-4">
            {achievements.map(achievement => <div key={achievement.id} className="text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-1 ${achievement.unlocked ? 'bg-yellow-100' : 'bg-gray-100'}`}>
                  <span className="text-xl">{achievement.icon}</span>
                </div>
                <div className={`text-xs ${achievement.unlocked ? 'text-gray-900' : 'text-gray-400'}`}>
                  {achievement.name}
                </div>
              </div>)}
          </div>
        </div>
      </div>

      {/* 最近活动 */}
      <div className="px-4 mt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">最近活动</h3>
        <div className="space-y-3">
          {recentActivities.map(activity => <div key={activity.id} className="bg-white rounded-lg shadow-sm p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium text-gray-900">{activity.date}</div>
                  <div className="text-sm text-gray-600 flex items-center mt-1">
                    <MapPin size={14} className="mr-1" />
                    {activity.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-gray-900">{activity.distance} km</div>
                  <div className="text-sm text-gray-600">{activity.pace}/km</div>
                </div>
              </div>
            </div>)}
        </div>
      </div>

      {/* 设置入口 */}
      <div className="px-4 mt-6">
        <div className="bg-white rounded-lg shadow-sm">
          <button className="w-full px-4 py-3 flex items-center justify-between">
            <div className="flex items-center">
              <Settings size={20} className="text-gray-600 mr-3" />
              <span className="text-gray-900">设置</span>
            </div>
            <ChevronRight size={20} className="text-gray-400" />
          </button>
        </div>
      </div>

      <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
    </div>;
}