import React, { useState } from 'react';

const BMICalculator: React.FC = () => {
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [feet, setFeet] = useState('');
  const [inches, setInches] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const calculateBMI = () => {
    let weightKg = parseFloat(weight);
    let heightM = parseFloat(height);

    if (units === 'imperial') {
      // Convert pounds to kg
      weightKg = parseFloat(weight) * 0.453592;
      // Convert feet and inches to meters
      const totalInches = parseFloat(feet) * 12 + parseFloat(inches);
      heightM = totalInches * 0.0254;
    } else {
      // Height in cm to meters
      heightM = parseFloat(height) / 100;
    }

    if (!weightKg || !heightM) return null;

    const bmi = weightKg / (heightM * heightM);
    return parseFloat(bmi.toFixed(1));
  };

  const getBMICategory = (bmi: number | null) => {
    if (!bmi) return { category: '', color: '', description: '' };

    if (bmi < 18.5) {
      return {
        category: 'Underweight',
        color: 'text-blue-600',
        description: 'Below normal weight'
      };
    } else if (bmi >= 18.5 && bmi < 25) {
      return {
        category: 'Normal weight',
        color: 'text-green-600',
        description: 'Healthy weight range'
      };
    } else if (bmi >= 25 && bmi < 30) {
      return {
        category: 'Overweight',
        color: 'text-yellow-600',
        description: 'Above normal weight'
      };
    } else {
      return {
        category: 'Obese',
        color: 'text-red-600',
        description: 'Significantly above normal weight'
      };
    }
  };

  const getIdealWeightRange = () => {
    let heightM = parseFloat(height);

    if (units === 'imperial') {
      const totalInches = parseFloat(feet) * 12 + parseFloat(inches);
      heightM = totalInches * 0.0254;
    } else {
      heightM = parseFloat(height) / 100;
    }

    if (!heightM) return null;

    const minWeight = 18.5 * heightM * heightM;
    const maxWeight = 24.9 * heightM * heightM;

    if (units === 'imperial') {
      return {
        min: (minWeight * 2.20462).toFixed(1),
        max: (maxWeight * 2.20462).toFixed(1),
        unit: 'lbs'
      };
    } else {
      return {
        min: minWeight.toFixed(1),
        max: maxWeight.toFixed(1),
        unit: 'kg'
      };
    }
  };

  const bmi = calculateBMI();
  const bmiCategory = getBMICategory(bmi);
  const idealWeight = getIdealWeightRange();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">BMI Calculator</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          {/* Unit Selection */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Unit System</h3>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="metric"
                  checked={units === 'metric'}
                  onChange={(e) => setUnits(e.target.value as 'metric')}
                  className="mr-2"
                />
                Metric (kg, cm)
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="imperial"
                  checked={units === 'imperial'}
                  onChange={(e) => setUnits(e.target.value as 'imperial')}
                  className="mr-2"
                />
                Imperial (lbs, ft/in)
              </label>
            </div>
          </div>

          {/* Input Form */}
          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Enter Your Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Weight ({units === 'metric' ? 'kg' : 'lbs'})
                </label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder={`Enter weight in ${units === 'metric' ? 'kg' : 'lbs'}`}
                />
              </div>
              
              {units === 'metric' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter height in cm"
                  />
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Height
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={feet}
                      onChange={(e) => setFeet(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Feet"
                    />
                    <input
                      type="number"
                      value={inches}
                      onChange={(e) => setInches(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Inches"
                    />
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Age (optional)
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Age"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Gender (optional)
                  </label>
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* BMI Result */}
          {bmi && (
            <div className="bg-white border-2 border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">Your BMI Result</h3>
              
              <div className="text-center mb-4">
                <div className="text-6xl font-bold text-blue-600 mb-2">{bmi}</div>
                <div className={`text-xl font-semibold ${bmiCategory.color}`}>
                  {bmiCategory.category}
                </div>
                <div className="text-gray-600 mt-2">{bmiCategory.description}</div>
              </div>
            </div>
          )}

          {/* BMI Categories */}
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">BMI Categories</h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between p-2 rounded bg-blue-100">
                <span>Underweight</span>
                <span className="font-bold">Below 18.5</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-green-100">
                <span>Normal weight</span>
                <span className="font-bold">18.5 - 24.9</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-yellow-100">
                <span>Overweight</span>
                <span className="font-bold">25 - 29.9</span>
              </div>
              <div className="flex justify-between p-2 rounded bg-red-100">
                <span>Obese</span>
                <span className="font-bold">30 and above</span>
              </div>
            </div>
          </div>

          {/* Ideal Weight Range */}
          {idealWeight && (
            <div className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-900 mb-4">Healthy Weight Range</h3>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {idealWeight.min} - {idealWeight.max} {idealWeight.unit}
                </div>
                <div className="text-sm text-green-700 mt-2">
                  Based on BMI 18.5 - 24.9 for your height
                </div>
              </div>
            </div>
          )}

          {/* Health Tips */}
          <div className="bg-yellow-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-900 mb-4">Health Tips</h3>
            
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• BMI is a screening tool, not a diagnostic tool</li>
              <li>• Consult healthcare professionals for health advice</li>
              <li>• Regular exercise and balanced diet are important</li>
              <li>• BMI may not accurately reflect health for athletes</li>
              <li>• Consider waist circumference and overall health</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;
