// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Search, Bell } from 'lucide-react';

import { TabBar } from '@/components/TabBar';
import { ClubCard } from '@/components/ClubCard';
import { ActivityCard } from '@/components/ActivityCard';
import { StatsCard } from '@/components/StatsCard';
export default function Home(props) {
  const {
    $w
  } = props;
  const [activeTab, setActiveTab] = useState('home');

  // 模拟数据
  const recommendedClubs = [{
    id: 1,
    name: '晨曦跑团',
    description: '每周三、六早晨6点，滨江公园集合',
    location: '滨江公园',
    members: 128,
    frequency: '每周2次'
  }, {
    id: 2,
    name: '城市夜跑',
    description: '下班后一起跑，释放一天压力',
    location: '市中心',
    members: 89,
    frequency: '每周3次'
  }];
  const hotActivities = [{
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
  }];
  const personalStats = {
    distance: 42.5,
    times: 8,
    avgPace: '5\'30"'
  };
  const handleClubClick = club => {
    $w.utils.navigateTo({
      pageId: 'club-detail',
      params: {
        clubId: club.id
      }
    });
  };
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
    if (tabId !== 'home') {
      $w.utils.navigateTo({
        pageId: tabId
      });
    }
  };
  return <div className="min-h-screen bg-gray-50 pb-20">
      {/* 顶部导航 */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">跑团助手</h1>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600">
              <Search size={20} />
            </button>
            <button className="text-gray-600">
              <Bell size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="px-4 py-4 space-y-6">
        {/* 个人数据卡片 */}
        <StatsCard stats={personalStats} />

        {/* 推荐跑团 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">推荐跑团</h2>
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'clubs'
          })} className="text-green-600 text-sm">
              查看更多
            </button>
          </div>
          {recommendedClubs.map(club => <ClubCard key={club.id} club={club} onClick={handleClubClick} />)}
        </div>

        {/* 热门活动 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">热门活动</h2>
            <button onClick={() => $w.utils.navigateTo({
            pageId: 'activities'
          })} className="text-green-600 text-sm">
              查看更多
            </button>
          </div>
          {hotActivities.map(activity => <ActivityCard key={activity.id} activity={activity} onClick={handleActivityClick} />)}
        </div>
      </div>

      {/* 底部导航 */}
      <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
    </div>;
}