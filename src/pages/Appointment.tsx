import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Clock, Calendar, ChevronDown } from 'lucide-react';

const Appointment: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const garage = location.state?.garage || { name: 'Sai Service Center' };

  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [selectedTime, setSelectedTime] = useState('10:00 AM');

  const dates = ['Today', 'Tomorrow', 'Monday, 23 Feb', 'Tuesday, 24 Feb'];
  const times = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-md bg-white h-[100dvh] flex flex-col shadow-2xl">
        
        <div className="flex-1 p-6 flex flex-col justify-center">
          <div className="w-20 h-20 bg-blue-50 rounded-full mx-auto flex items-center justify-center mb-6 text-center">
            <Clock size={40} className="text-blue-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Garage Appointment</h2>
          <p className="text-gray-500 mb-8 text-center">Choose your preferred slot</p>
          
          <div className="space-y-4">
            {/* Garage Info (Static) */}
            <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
              <p className="text-xs text-blue-600 font-bold uppercase mb-1">Selected Garage</p>
              <p className="font-bold text-gray-800 text-lg">{garage.name}</p>
            </div>

            {/* Date Selection */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Calendar size={16} className="text-gray-400" /> Select Date
              </label>
              <div className="relative">
                <select 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  {dates.map(date => <option key={date} value={date}>{date}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>

            {/* Time Selection */}
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Clock size={16} className="text-gray-400" /> Select Time
              </label>
              <div className="relative">
                <select 
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl font-bold text-gray-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  {times.map(time => <option key={time} value={time}>{time}</option>)}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={20} />
              </div>
            </div>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="p-5 space-y-3">
          <button 
            onClick={() => navigate('/final-success', { state: { garage, slot: { date: selectedDate, time: selectedTime } } })}
            className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 active:scale-[0.98] transition-all"
          >
            Confirm Appointment
          </button>
          
          <button 
            onClick={() => navigate('/garages')}
            className="w-full bg-gray-100 text-gray-700 p-4 rounded-xl font-bold text-lg hover:bg-gray-200 transition-all"
          >
            Change Garage
          </button>
        </div>

      </div>
    </div>
  );
};

export default Appointment;