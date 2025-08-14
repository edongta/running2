// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Search, Filter } from 'lucide-react';

import { TabBar } from '@/components/TabBar';
import { ClubCard } from '@/components/ClubCard';
export default function Clubs(props) {
  const {
    $w
  } = props;
  const [activeTab, setActiveTab] = useState('clubs');
  const allClubs = [{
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
  }, {
    id: 3,
    name: '马拉松训练营',
    description: '专业教练指导，备战各类马拉松赛事',
    location: '体育中心',
    members: 256,
    frequency: '每周4次'
  }, {
    id: 4,
    name: '女子跑团',
    description: '专为女性跑者打造的安全跑步环境',
    location: '各大公园',
    members: 167,
    frequency: '每周3次'
  }];
  const handleClubClick = club => {
    $w.utils.navigateTo({
      pageId: 'club-detail',
      params: {
        clubId: club.id
      }
    });
  };
  const handleTabChange = tabId => {
    setActiveTab(tabId);
    if (tabId !== 'clubs') {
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
              <input type="text" placeholder="搜索跑团名称、地点" className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg text-sm" />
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
          {['全部', '附近', '热门', '新手友好', '专业训练'].map(tag => <button key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm whitespace-nowrap">
              {tag}
            </button>)}
        </div>
      </div>

      {/* 跑团列表 */}
      <div className="px-4 py-4">
        {allClubs.map(club => <ClubCard key={club.id} club={club} onClick={handleClubClick} />)}
      </div>

      <TabBar activeTab={activeTab} onTabChange={handleTabChange} />
    </div>;
}