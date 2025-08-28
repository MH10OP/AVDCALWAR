import React, { useState } from 'react';

const PercentageCalculator: React.FC = () => {
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [percentage, setPercentage] = useState('');
  const [results, setResults] = useState({
    percentageOf: '',
    percentageIncrease: '',
    percentageDecrease: '',
    whatPercent: ''
  });

  const calculate = () => {
    const num1 = parseFloat(value1) || 0;
    const num2 = parseFloat(value2) || 0;
    const percent = parseFloat(percentage) || 0;

    setResults({
      percentageOf: ((percent / 100) * num1).toFixed(2),
      percentageIncrease: (num1 + (percent / 100) * num1).toFixed(2),
      percentageDecrease: (num1 - (percent / 100) * num1).toFixed(2),
      whatPercent: num1 !== 0 ? ((num2 / num1) * 100).toFixed(2) : '0'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Percentage Calculator</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Value 1
            </label>
            <input
              type="number"
              value={value1}
              onChange={(e) => setValue1(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter first value"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Value 2
            </label>
            <input
              type="number"
              value={value2}
              onChange={(e) => setValue2(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter second value"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Percentage
            </label>
            <input
              type="number"
              value={percentage}
              onChange={(e) => setPercentage(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter percentage"
            />
          </div>
          
          <button
            onClick={calculate}
            className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Calculate
          </button>
        </div>
        
        <div className="space-y-4">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">
              {percentage}% of {value1}
            </h3>
            <p className="text-2xl font-bold text-blue-600">{results.percentageOf}</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">
              {value1} + {percentage}%
            </h3>
            <p className="text-2xl font-bold text-green-600">{results.percentageIncrease}</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">
              {value1} - {percentage}%
            </h3>
            <p className="text-2xl font-bold text-red-600">{results.percentageDecrease}</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="font-medium text-gray-900 mb-2">
              {value2} is what % of {value1}?
            </h3>
            <p className="text-2xl font-bold text-purple-600">{results.whatPercent}%</p>
          </div>
        </div>
      </div>
      
      <div className="bg-blue-50 p-4 rounded-lg">
        <h3 className="font-medium text-blue-900 mb-2">Common Percentage Calculations</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• To find what percentage one number is of another: (Part ÷ Whole) × 100</li>
          <li>• To find a percentage of a number: (Percentage ÷ 100) × Number</li>
          <li>• To calculate percentage increase: ((New - Original) ÷ Original) × 100</li>
          <li>• To calculate percentage decrease: ((Original - New) ÷ Original) × 100</li>
        </ul>
      </div>
    </div>
  );
};

export default PercentageCalculator;
