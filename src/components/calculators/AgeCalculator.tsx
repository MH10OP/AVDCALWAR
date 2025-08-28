import React, { useState } from 'react';

const AgeCalculator: React.FC = () => {
  const [birthDate, setBirthDate] = useState('');
  const [targetDate, setTargetDate] = useState(new Date().toISOString().split('T')[0]);

  const calculateAge = () => {
    if (!birthDate) return null;

    const birth = new Date(birthDate);
    const target = new Date(targetDate);
    
    if (birth > target) return null;

    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += lastMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    const totalDays = Math.floor((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = totalDays * 24;
    const totalMinutes = totalHours * 60;
    const totalSeconds = totalMinutes * 60;

    return {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      totalHours,
      totalMinutes,
      totalSeconds
    };
  };

  const getNextBirthday = () => {
    if (!birthDate) return null;

    const birth = new Date(birthDate);
    const today = new Date();
    const currentYear = today.getFullYear();
    
    let nextBirthday = new Date(currentYear, birth.getMonth(), birth.getDate());
    
    if (nextBirthday < today) {
      nextBirthday = new Date(currentYear + 1, birth.getMonth(), birth.getDate());
    }

    const daysUntil = Math.ceil((nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      date: nextBirthday.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      }),
      daysUntil
    };
  };

  const getBirthDayOfWeek = () => {
    if (!birthDate) return '';
    return new Date(birthDate).toLocaleDateString('en-US', { weekday: 'long' });
  };

  const getZodiacSign = () => {
    if (!birthDate) return '';
    
    const birth = new Date(birthDate);
    const month = birth.getMonth() + 1;
    const day = birth.getDate();

    if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries ♈';
    if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus ♉';
    if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini ♊';
    if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer ♋';
    if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo ♌';
    if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo ♍';
    if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra ♎';
    if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio ♏';
    if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius ♐';
    if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn ♑';
    if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius ♒';
    if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) return 'Pisces ♓';
    
    return '';
  };

  const age = calculateAge();
  const nextBirthday = getNextBirthday();
  const birthDayOfWeek = getBirthDayOfWeek();
  const zodiacSign = getZodiacSign();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Age Calculator</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Input Section */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Enter Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Calculate Age On (Default: Today)
                </label>
                <input
                  type="date"
                  value={targetDate}
                  onChange={(e) => setTargetDate(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Birth Information */}
          {birthDate && (
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Birth Information</h3>
              
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Birth Date:</span>
                  <span className="font-bold">{new Date(birthDate).toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                <div className="flex justify-between">
                  <span>Day of Week:</span>
                  <span className="font-bold">{birthDayOfWeek}</span>
                </div>
                <div className="flex justify-between">
                  <span>Zodiac Sign:</span>
                  <span className="font-bold">{zodiacSign}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {/* Age Results */}
          {age && (
            <div className="bg-purple-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-900 mb-4">Your Age</h3>
              
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  {age.years} years
                </div>
                <div className="text-lg text-purple-700">
                  {age.months} months, {age.days} days
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-bold text-2xl text-blue-600">{age.totalMonths.toLocaleString()}</div>
                  <div className="text-gray-600">Months</div>
                </div>
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-bold text-2xl text-green-600">{age.totalWeeks.toLocaleString()}</div>
                  <div className="text-gray-600">Weeks</div>
                </div>
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-bold text-2xl text-yellow-600">{age.totalDays.toLocaleString()}</div>
                  <div className="text-gray-600">Days</div>
                </div>
                <div className="bg-white p-3 rounded text-center">
                  <div className="font-bold text-2xl text-red-600">{age.totalHours.toLocaleString()}</div>
                  <div className="text-gray-600">Hours</div>
                </div>
              </div>
            </div>
          )}

          {/* Next Birthday */}
          {nextBirthday && (
            <div className="bg-yellow-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-yellow-900 mb-4">Next Birthday</h3>
              
              <div className="text-center">
                <div className="text-xl font-bold text-yellow-700 mb-2">
                  {nextBirthday.date}
                </div>
                <div className="text-lg text-yellow-600">
                  {nextBirthday.daysUntil} days to go!
                </div>
              </div>
            </div>
          )}

          {/* Fun Facts */}
          {age && (
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Fun Facts</h3>
              
              <div className="space-y-2 text-sm">
                <div>• You'"ve lived approximately <span className="font-bold">{age.totalMinutes.toLocaleString()}</span> minutes</div>
                <div>• You'"ve lived approximately <span className="font-bold">{age.totalSeconds.toLocaleString()}</span> seconds</div>
                <div>• Your heart has beaten approximately <span className="font-bold">{(age.totalMinutes * 70).toLocaleString()}</span> times</div>
                <div>• You'"ve experienced approximately <span className="font-bold">{age.years}</span> birthdays</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgeCalculator;
