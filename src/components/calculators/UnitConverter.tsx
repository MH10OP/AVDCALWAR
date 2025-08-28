import React, { useState, useEffect } from 'react';

const UnitConverter: React.FC = () => {
  const [category, setCategory] = useState('length');
  const [fromUnit, setFromUnit] = useState('meter');
  const [toUnit, setToUnit] = useState('feet');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');

  const conversionData: { [key: string]: { [key: string]: { name: string; factor: number } } } = {
    length: {
      meter: { name: 'Meter', factor: 1 },
      kilometer: { name: 'Kilometer', factor: 1000 },
      centimeter: { name: 'Centimeter', factor: 0.01 },
      millimeter: { name: 'Millimeter', factor: 0.001 },
      inch: { name: 'Inch', factor: 0.0254 },
      feet: { name: 'Feet', factor: 0.3048 },
      yard: { name: 'Yard', factor: 0.9144 },
      mile: { name: 'Mile', factor: 1609.34 },
    },
    weight: {
      kilogram: { name: 'Kilogram', factor: 1 },
      gram: { name: 'Gram', factor: 0.001 },
      pound: { name: 'Pound', factor: 0.453592 },
      ounce: { name: 'Ounce', factor: 0.0283495 },
      ton: { name: 'Metric Ton', factor: 1000 },
      stone: { name: 'Stone', factor: 6.35029 },
    },
    temperature: {
      celsius: { name: 'Celsius', factor: 1 },
      fahrenheit: { name: 'Fahrenheit', factor: 1 },
      kelvin: { name: 'Kelvin', factor: 1 },
    },
    area: {
      square_meter: { name: 'Square Meter', factor: 1 },
      square_kilometer: { name: 'Square Kilometer', factor: 1000000 },
      square_centimeter: { name: 'Square Centimeter', factor: 0.0001 },
      square_foot: { name: 'Square Foot', factor: 0.092903 },
      square_inch: { name: 'Square Inch', factor: 0.00064516 },
      acre: { name: 'Acre', factor: 4046.86 },
      hectare: { name: 'Hectare', factor: 10000 },
    },
    volume: {
      liter: { name: 'Liter', factor: 1 },
      milliliter: { name: 'Milliliter', factor: 0.001 },
      gallon_us: { name: 'Gallon (US)', factor: 3.78541 },
      quart_us: { name: 'Quart (US)', factor: 0.946353 },
      pint_us: { name: 'Pint (US)', factor: 0.473176 },
      cup_us: { name: 'Cup (US)', factor: 0.236588 },
      fluid_ounce_us: { name: 'Fluid Ounce (US)', factor: 0.0295735 },
      cubic_meter: { name: 'Cubic Meter', factor: 1000 },
    },
    speed: {
        meter_per_second: { name: 'Meter/Second', factor: 1 },
        kilometer_per_hour: { name: 'Kilometer/Hour', factor: 0.277778 },
        mile_per_hour: { name: 'Mile/Hour', factor: 0.44704 },
        feet_per_second: { name: 'Feet/Second', factor: 0.3048 },
        knot: { name: 'Knot', factor: 0.514444 },
    }
  };

  const convertTemperature = (value: number, from: string, to: string): number => {
    let celsius: number;
    switch (from) {
      case 'fahrenheit':
        celsius = (value - 32) * 5/9;
        break;
      case 'kelvin':
        celsius = value - 273.15;
        break;
      default:
        celsius = value;
    }

    switch (to) {
      case 'fahrenheit':
        return celsius * 9/5 + 32;
      case 'kelvin':
        return celsius + 273.15;
      default:
        return celsius;
    }
  };

  const convert = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult('');
      return;
    }

    if (category === 'temperature') {
      const converted = convertTemperature(value, fromUnit, toUnit);
      setResult(converted.toFixed(6));
    } else {
      const categoryData = conversionData[category];
      const fromFactor = categoryData[fromUnit].factor;
      const toFactor = categoryData[toUnit].factor;
      
      const baseValue = value * fromFactor;
      const convertedValue = baseValue / toFactor;
      setResult(convertedValue.toFixed(6));
    }
  };

  useEffect(() => {
    if (inputValue) {
      convert();
    } else {
      setResult('');
    }
  }, [inputValue, fromUnit, toUnit, category]);

  useEffect(() => {
    const categoryData = conversionData[category];
    const units = Object.keys(categoryData);
    setFromUnit(units[0]);
    setToUnit(units[1] || units[0]);
    setInputValue('');
    setResult('');
  }, [category]);

  const categoryData = conversionData[category];
  const units = Object.keys(categoryData);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Unit Converter</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Setup</h3>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Conversion Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {Object.keys(conversionData).map(cat => (
                  <option key={cat} value={cat} className="capitalize">{cat.charAt(0).toUpperCase() + cat.slice(1).replace(/_/g, ' ')}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-center space-x-4 mt-4">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
                <select
                  value={fromUnit}
                  onChange={(e) => setFromUnit(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {units.map(unit => (
                    <option key={unit} value={unit}>{categoryData[unit].name}</option>
                  ))}
                </select>
              </div>
              
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
                <select
                  value={toUnit}
                  onChange={(e) => setToUnit(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {units.map(unit => (
                    <option key={unit} value={unit}>{categoryData[unit].name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Value to Convert</label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter value"
              />
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-blue-50 p-6 rounded-lg h-full flex flex-col justify-center">
            <h3 className="text-lg font-semibold text-blue-900 mb-4 text-center">Result</h3>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 break-all">
                {result || '0'}
              </div>
              <div className="text-gray-600 mt-2">
                {result && categoryData[toUnit]?.name}
              </div>
            </div>
            <div className="text-center text-gray-500 text-sm mt-4">
              {inputValue && fromUnit && toUnit && result &&
                `${inputValue} ${categoryData[fromUnit]?.name} = ${result} ${categoryData[toUnit]?.name}`
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
