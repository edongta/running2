// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { TrendingUp, Target, Award } from 'lucide-react';

export function StatsCard({
  stats
}) {
  return <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-4 text-white">
      <h3 className="text-lg font-semibold mb-3">本月跑步数据</h3>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.distance}</div>
          <div className="text-sm opacity-90">总里程(km)</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.times}</div>
          <div className="text-sm opacity-90">跑步次数</div>
        </div>
        
        <div className="text-center">
          <div className="text-2xl font-bold">{stats.avgPace}</div>
          <div className="text-sm opacity-90">平均配速</div>
        </div>
      </div>
      
      <div className="mt-4 flex items-center justify-between text-sm">
        <span className="flex items-center">
          <TrendingUp size={16} className="mr-1" />
          较上月 +15%
        </span>
        <span className="flex items-center">
          <Target size={16} className="mr-1" />
          目标完成 75%
        </span>
      </div>
    </div>;
}