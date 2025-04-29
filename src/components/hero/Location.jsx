// import React, { useState } from 'react';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { useState } from 'react';
export default function Location() {
  const [location, setLocation] = useState('');

  return (
    <div className="w-full p-4 hover:bg-gray-50 rounded-xl transition-colors">
      <div className="flex items-center gap-3">
        <FaMapMarkerAlt className="text-blue-500 text-xl flex-shrink-0" />
        <div className="flex-1">
          <label className="text-xs text-gray-500 font-medium">Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Where are you going?"
            className="w-full bg-transparent border-none p-0 text-sm font-medium text-gray-800 focus:outline-none focus:ring-0 placeholder-gray-400"
          />
        </div>
      </div>
    </div>
  );
}