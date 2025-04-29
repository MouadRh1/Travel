// import React, { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useState } from "react";
export default function Date() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  return (
    <div className="flex items-center gap-2 w-full p-4 hover:bg-gray-50 rounded-xl transition-colors">
      <FaCalendarAlt className="text-blue-500 text-xl flex-shrink-0" />
      
      <div className="flex-1 grid grid-cols-2 gap-2">
        <div>
          <p className="text-xs text-gray-500 font-medium">Check in</p>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            placeholderText="Select date"
            className="w-full bg-transparent border-none p-0 text-sm font-medium text-gray-800 focus:outline-none focus:ring-0 cursor-pointer"
            dateFormat="MMM d, yyyy"
            required
          />
        </div>
        
        <div>
          <p className="text-xs text-gray-500 font-medium">Check out</p>
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate}
            placeholderText="Select date"
            className="w-full bg-transparent border-none p-0 text-sm font-medium text-gray-800 focus:outline-none focus:ring-0 cursor-pointer"
            dateFormat="MMM d, yyyy"
            required
          />
        </div>
      </div>
    </div>
  );
}