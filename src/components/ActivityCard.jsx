// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export function ActivityCard({
  activity,
  onClick
}) {
  return <div onClick={() => onClick(activity)} className="bg-white rounded-lg shadow-sm p-4 mb-3 active:shadow-md transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{activity.title}</h3>
          <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
          
          <div className="grid grid-cols-2 gap-2 mt-3 text-sm text-gray-500">
            <span className="flex items-center">
              <Calendar size={14} className="mr-1" />
              {activity.date}
            </span>
            <span className="flex items-center">
              <Clock size={14} className="mr-1" />
              {activity.time}
            </span>
            <span className="flex items-center">
              <MapPin size={14} className="mr-1" />
              {activity.location}
            </span>
            <span className="flex items-center">
              <Users size={14} className="mr-1" />
              {activity.joined}/{activity.limit}人
            </span>
          </div>
        </div>
        
        <div className="ml-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">{activity.distance}km</span>
          </div>
        </div>
      </div>
    </div>;
}