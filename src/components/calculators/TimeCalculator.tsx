import React, { useState } from 'react';

const TimeCalculator: React.FC = () => {
  const [time1, setTime1] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [time2, setTime2] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [timeFormatInput, setTimeFormatInput] = useState('');
  const [addTime, setAddTime] = useState({ hours: 0, minutes: 0, seconds: 0 });

  const addTimes = () => {
    const totalSeconds1 = time1.hours * 3600 + time1.minutes * 60 + time1.seconds;
    const totalSeconds2 = time2.hours * 3600 + time2.minutes * 60 + time2.seconds;
    const totalSeconds = totalSeconds1 + totalSeconds2;
    
    return {
      hours: Math.floor(totalSeconds / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
  };

  const subtractTimes = () => {
    const totalSeconds1 = time1.hours * 3600 + time1.minutes * 60 + time1.seconds;
    const totalSeconds2 = time2.hours * 3600 + time2.minutes * 60 + time2.seconds;
    const totalSeconds = Math.abs(totalSeconds1 - totalSeconds2);
    
    return {
      hours: Math.floor(totalSeconds / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60
    };
  };

  const convertToSeconds = (time: { hours: number; minutes: number; seconds: number }) => {
    return time.hours * 3600 + time.minutes * 60 + time.seconds;
  };

  const convertToMinutes = (time: { hours: number; minutes: number; seconds: number }) => {
    return (time.hours * 60 + time.minutes + time.seconds / 60).toFixed(2);
  };

  const convertToHours = (time: { hours: number; minutes: number; seconds: number }) => {
    return (time.hours + time.minutes / 60 + time.seconds / 3600).toFixed(2);
  };

  const parseTimeString = (timeStr: string) => {
    const parts = timeStr.split(':');
    if (parts.length === 3) {
      return {
        hours: parseInt(parts[0]) || 0,
        minutes: parseInt(parts[1]) || 0,
        seconds: parseInt(parts[2]) || 0
      };
    }
    return { hours: 0, minutes: 0, seconds: 0 };
  };

  const formatTime = (time: { hours: number; minutes: number; seconds: number }) => {
    return `${time.hours.toString().padStart(2, '0')}:${time.minutes.toString().padStart(2, '0')}:${time.seconds.toString().padStart(2, '0')}`;
  };

  const addResult = addTimes();
  const subtractResult = subtractTimes();
  const parsedTime = parseTimeString(timeFormatInput);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Time Calculator</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Time Addition/Subtraction */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Time Operations</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time 1</label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    placeholder="Hours"
                    value={time1.hours}
                    onChange={(e) => setTime1({ ...time1, hours: parseInt(e.target.value) || 0 })}
                    className="p-2 border border-gray-300 rounded text-center"
                    min="0"
                  />
                  <input
                    type="number"
                    placeholder="Minutes"
                    value={time1.minutes}
                    onChange={(e) => setTime1({ ...time1, minutes: parseInt(e.target.value) || 0 })}
                    className="p-2 border border-gray-300 rounded text-center"
                    min="0"
                    max="59"
                  />
                  <input
                    type="number"
                    placeholder="Seconds"
                    value={time1.seconds}
                    onChange={(e) => setTime1({ ...time1, seconds: parseInt(e.target.value) || 0 })}
                    className="p-2 border border-gray-300 rounded text-center"
                    min="0"
                    max="59"
                  />
                </div>
                <div className="text-center text-sm text-gray-600 mt-1">
                  {formatTime(time1)}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Time 2</label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    placeholder="Hours"
                    value={time2.hours}
                    onChange={(e) => setTime2({ ...time2, hours: parseInt(e.target.value) || 0 })}
                    className="p-2 border border-gray-300 rounded text-center"
                    min="0"
                  />
                  <input
                    type="number"
                    placeholder="Minutes"
                    value={time2.minutes}
                    onChange={(e) => setTime2({ ...time2, minutes: parseInt(e.target.value) || 0 })}
                    className="p-2 border border-gray-300 rounded text-center"
                    min="0"
                    max="59"
                  />
                  <input
                    type="number"
                    placeholder="Seconds"
                    value={time2.seconds}
                    onChange={(e) => setTime2({ ...time2, seconds: parseInt(e.target.value) || 0 })}
                    className="p-2 border border-gray-300 rounded text-center"
                    min="0"
                    max="59"
                  />
                </div>
                <div className="text-center text-sm text-gray-600 mt-1">
                  {formatTime(time2)}
                </div>
              </div>
            </div>
          </div>

          {/* Time Format Converter */}
          <div className="bg-green-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-green-900 mb-4">Time Format Converter</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Time (HH:MM:SS)
                </label>
                <input
                  type="text"
                  value={timeFormatInput}
                  onChange={(e) => setTimeFormatInput(e.target.value)}
                  placeholder="14:30:45"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>
              
              {timeFormatInput && (
                <div className="bg-white p-4 rounded-lg border space-y-2">
                  <div><span className="font-medium">12-hour format:</span> {new Date(`2000-01-01T${timeFormatInput}`).toLocaleTimeString('en-US', { hour12: true })}</div>
                  <div><span className="font-medium">24-hour format:</span> {timeFormatInput}</div>
                  <div><span className="font-medium">Total seconds:</span> {convertToSeconds(parsedTime)}</div>
                  <div><span className="font-medium">Total minutes:</span> {convertToMinutes(parsedTime)}</div>
                  <div><span className="font-medium">Total hours:</span> {convertToHours(parsedTime)}</div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Results */}
          <div className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-900 mb-4">Results</h3>
            
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-medium text-gray-900 mb-2">Addition Result</h4>
                <div className="text-2xl font-bold text-purple-600">
                  {formatTime(addResult)}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {convertToSeconds(addResult)} seconds total
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-medium text-gray-900 mb-2">Subtraction Result</h4>
                <div className="text-2xl font-bold text-purple-600">
                  {formatTime(subtractResult)}
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  {convertToSeconds(subtractResult)} seconds difference
                </div>
              </div>
            </div>
          </div>

          {/* Time Zone Converter */}
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-900 mb-4">Current Time Info</h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Local Time:</span>
                <span className="font-bold">{new Date().toLocaleTimeString()}</span>
              </div>
              <div className="flex justify-between">
                <span>UTC Time:</span>
                <span className="font-bold">{new Date().toUTCString().split(' ')[4]}</span>
              </div>
              <div className="flex justify-between">
                <span>Unix Timestamp:</span>
                <span className="font-bold">{Math.floor(Date.now() / 1000)}</span>
              </div>
            </div>
          </div>

          {/* Quick Conversions */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Conversions</h3>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium">1 minute = 60 seconds</div>
                <div className="font-medium">1 hour = 60 minutes</div>
                <div className="font-medium">1 day = 24 hours</div>
              </div>
              <div>
                <div className="font-medium">1 hour = 3,600 seconds</div>
                <div className="font-medium">1 day = 1,440 minutes</div>
                <div className="font-medium">1 day = 86,400 seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeCalculator;
