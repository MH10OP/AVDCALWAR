import React, { useState } from 'react';

const DateCalculator: React.FC = () => {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [addDate, setAddDate] = useState('');
  const [addDays, setAddDays] = useState('');
  const [subtractDate, setSubtractDate] = useState('');
  const [subtractDays, setSubtractDays] = useState('');

  const calculateDateDifference = () => {
    if (!startDate || !endDate) return null;
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30.44); // Average days per month
    const diffYears = Math.floor(diffDays / 365.25); // Account for leap years
    
    return { days: diffDays, weeks: diffWeeks, months: diffMonths, years: diffYears };
  };

  const addDaysToDate = () => {
    if (!addDate || !addDays) return '';
    
    const date = new Date(addDate);
    date.setDate(date.getDate() + parseInt(addDays));
    return date.toISOString().split('T')[0];
  };

  const subtractDaysFromDate = () => {
    if (!subtractDate || !subtractDays) return '';
    
    const date = new Date(subtractDate);
    date.setDate(date.getDate() - parseInt(subtractDays));
    return date.toISOString().split('T')[0];
  };

  const difference = calculateDateDifference();
  const addResult = addDaysToDate();
  const subtractResult = subtractDaysFromDate();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Date Calculator</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Date Difference Calculator */}
        <div className="bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">Date Difference</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                End Date
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            
            {difference && (
              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-medium text-gray-900 mb-2">Difference:</h4>
                <div className="space-y-1 text-sm">
                  <div><span className="font-bold text-blue-600">{difference.days}</span> days</div>
                  <div><span className="font-bold text-blue-600">{difference.weeks}</span> weeks</div>
                  <div><span className="font-bold text-blue-600">{difference.months}</span> months</div>
                  <div><span className="font-bold text-blue-600">{difference.years}</span> years</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Add Days Calculator */}
        <div className="bg-green-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-green-900 mb-4">Add Days</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={addDate}
                onChange={(e) => setAddDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Days to Add
              </label>
              <input
                type="number"
                value={addDays}
                onChange={(e) => setAddDays(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                placeholder="Enter number of days"
              />
            </div>
            
            {addResult && (
              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-medium text-gray-900 mb-2">Result:</h4>
                <div className="text-sm">
                  <div className="font-bold text-green-600 text-lg">{addResult}</div>
                  <div className="text-gray-600 mt-1">{formatDate(addResult)}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Subtract Days Calculator */}
        <div className="bg-red-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-red-900 mb-4">Subtract Days</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Start Date
              </label>
              <input
                type="date"
                value={subtractDate}
                onChange={(e) => setSubtractDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Days to Subtract
              </label>
              <input
                type="number"
                value={subtractDays}
                onChange={(e) => setSubtractDays(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500"
                placeholder="Enter number of days"
              />
            </div>
            
            {subtractResult && (
              <div className="bg-white p-4 rounded-lg border">
                <h4 className="font-medium text-gray-900 mb-2">Result:</h4>
                <div className="text-sm">
                  <div className="font-bold text-red-600 text-lg">{subtractResult}</div>
                  <div className="text-gray-600 mt-1">{formatDate(subtractResult)}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      <div className="mt-6 bg-gray-50 p-4 rounded-lg">
        <h3 className="font-medium text-gray-900 mb-2">Today'"s Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Today:</span>
            <div className="font-bold">{new Date().toLocaleDateString()}</div>
          </div>
          <div>
            <span className="text-gray-600">Day of Week:</span>
            <div className="font-bold">{new Date().toLocaleDateString('en-US', { weekday: 'long' })}</div>
          </div>
          <div>
            <span className="text-gray-600">Day of Year:</span>
            <div className="font-bold">{Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24))}</div>
          </div>
          <div>
            <span className="text-gray-600">Week of Year:</span>
            <div className="font-bold">{Math.ceil(Math.floor((new Date().getTime() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24)) / 7)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateCalculator;
