// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Search, Filter, Calendar } from 'lucide-react';

import { TabBar } from '@/components/TabBar';
import { ActivityCard } from '@/components/ActivityCard';
export default function Activities(props) {
  const {
    $w
  } = props;
  const [activeTab, setActiveTab] = useState('activities');
  const allActivities = [{
    id: 1,
    title: '周末10公里拉练',
    description: '一起挑战10公里，配速6分以内',
    date: '周六',
    time: '07:00',
    location: '奥体中心',
    distance: 10,
    joined: 23,
    limit: 30
  }, {
    id: 2,
    title: '夜跑5公里',
    description: '轻松夜跑，享受城市夜景',
    date: '周三',
    time: '19:30',
    location: '江滩公园',
    distance: 5,
    joined: 15,
    limit: 20
  }, {
    id: 3,
    title: '半程马拉松训练',
    description: '备战半马，长距离耐力训练',
    date: '周日',
    time: '06:00',
    location: '环湖路',
    distance: 21,
    joined: 12,
    limit: 15
  }, {
    id: 4,
    title: '新手5公里体验',
    description: '专为新手设计，配速7分轻松跑',
    date: '周六',
    time: '17:00',
    location: '市民广场',
    distance: 5,
    joined: 8,
    limit: 25
  }];
  const handleActivityClick = activity => {
    $w.utils.navigateTo({
      pageId: 'activity-detail',
      params: {
        activityId: activity.id
      }
    });
  };
  const handleTabChange = tabId => {
    setActiveTab(tabId);
    if (tabId !== 'activities') {
      $w.utils.navigateTo({
        pageId: tabId
      });
    }
  };
  return <div className="min-h-screen bg-gray-50 pb-20">
      {/* 顶部搜索栏 */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-3">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input type="text" placeholder="搜索活动名称、地点" className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm" />
            </div>
            <button className="p-2 text-gray-600">
              <Filter size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* 筛选标签 */}
      <div className="bg-white px-4 py-3 border-b">
        <div className="flex space-x-2 overflow-x-auto">
          {['全部', '今日', '本周', '长跑', '短跑', '新手'].map(tag => <button key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm whitespace-nowrap">
              {tag}
            </button>)}
        </div>
      </div>

      {/* 活动列表 */}
      <div className="px-4 py-4">
        {allActivities.map(activity => <ActivityCard key={activity.id} activity={activity} onClick={handleActivityClick} />)}
      </div>

      <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
    </div>;
}