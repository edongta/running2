// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { MapPin, Users, Clock } from 'lucide-react';

export function ClubCard({
  club,
  onClick
}) {
  return <div onClick={() => onClick(club)} className="bg-white rounded-lg shadow-sm p-4 mb-3 active:shadow-md transition-shadow">
      <div className="flex items-start space-x-3">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">{club.name.charAt(0)}</span>
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{club.name}</h3>
          <p className="text-sm text-gray-600 mt-1">{club.description}</p>
          
          <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
            <span className="flex items-center">
              <MapPin size={12} className="mr-1" />
              {club.location}
            </span>
            <span className="flex items-center">
              <Users size={12} className="mr-1" />
              {club.members}人
            </span>
            <span className="flex items-center">
              <Clock size={12} className="mr-1" />
              {club.frequency}
            </span>
          </div>
        </div>
      </div>
    </div>;
}