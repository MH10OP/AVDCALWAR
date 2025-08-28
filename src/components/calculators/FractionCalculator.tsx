import React, { useState } from 'react';

interface Fraction {
  numerator: number;
  denominator: number;
}

const FractionCalculator: React.FC = () => {
  const [fraction1, setFraction1] = useState<Fraction>({ numerator: 1, denominator: 2 });
  const [fraction2, setFraction2] = useState<Fraction>({ numerator: 1, denominator: 3 });
  const [result, setResult] = useState<Fraction>({ numerator: 0, denominator: 1 });
  const [operation, setOperation] = useState('+');

  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b);
  };

  const simplifyFraction = (frac: Fraction): Fraction => {
    const divisor = gcd(Math.abs(frac.numerator), Math.abs(frac.denominator));
    return {
      numerator: frac.numerator / divisor,
      denominator: frac.denominator / divisor
    };
  };

  const addFractions = (f1: Fraction, f2: Fraction): Fraction => {
    return simplifyFraction({
      numerator: f1.numerator * f2.denominator + f2.numerator * f1.denominator,
      denominator: f1.denominator * f2.denominator
    });
  };

  const subtractFractions = (f1: Fraction, f2: Fraction): Fraction => {
    return simplifyFraction({
      numerator: f1.numerator * f2.denominator - f2.numerator * f1.denominator,
      denominator: f1.denominator * f2.denominator
    });
  };

  const multiplyFractions = (f1: Fraction, f2: Fraction): Fraction => {
    return simplifyFraction({
      numerator: f1.numerator * f2.numerator,
      denominator: f1.denominator * f2.denominator
    });
  };

  const divideFractions = (f1: Fraction, f2: Fraction): Fraction => {
    return simplifyFraction({
      numerator: f1.numerator * f2.denominator,
      denominator: f1.denominator * f2.numerator
    });
  };

  const calculate = () => {
    let newResult: Fraction;
    
    switch (operation) {
      case '+':
        newResult = addFractions(fraction1, fraction2);
        break;
      case '-':
        newResult = subtractFractions(fraction1, fraction2);
        break;
      case '×':
        newResult = multiplyFractions(fraction1, fraction2);
        break;
      case '÷':
        newResult = divideFractions(fraction1, fraction2);
        break;
      default:
        newResult = { numerator: 0, denominator: 1 };
    }
    
    setResult(newResult);
  };

  const fractionToDecimal = (frac: Fraction): number => {
    return frac.numerator / frac.denominator;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Fraction Calculator</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Calculation</h3>
            
            <div className="flex items-center justify-center space-x-4 mb-6">
              {/* Fraction 1 */}
              <div className="text-center">
                <input
                  type="number"
                  value={fraction1.numerator}
                  onChange={(e) => setFraction1({ ...fraction1, numerator: parseInt(e.target.value) || 0 })}
                  className="w-16 p-2 text-center border border-gray-300 rounded"
                />
                <div className="border-t border-gray-400 my-1"></div>
                <input
                  type="number"
                  value={fraction1.denominator}
                  onChange={(e) => setFraction1({ ...fraction1, denominator: parseInt(e.target.value) || 1 })}
                  className="w-16 p-2 text-center border border-gray-300 rounded"
                />
              </div>
              
              {/* Operation */}
              <select
                value={operation}
                onChange={(e) => setOperation(e.target.value)}
                className="p-2 border border-gray-300 rounded text-2xl"
              >
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="×">×</option>
                <option value="÷">÷</option>
              </select>
              
              {/* Fraction 2 */}
              <div className="text-center">
                <input
                  type="number"
                  value={fraction2.numerator}
                  onChange={(e) => setFraction2({ ...fraction2, numerator: parseInt(e.target.value) || 0 })}
                  className="w-16 p-2 text-center border border-gray-300 rounded"
                />
                <div className="border-t border-gray-400 my-1"></div>
                <input
                  type="number"
                  value={fraction2.denominator}
                  onChange={(e) => setFraction2({ ...fraction2, denominator: parseInt(e.target.value) || 1 })}
                  className="w-16 p-2 text-center border border-gray-300 rounded"
                />
              </div>
              
              <span className="text-2xl">=</span>
              
              {/* Result */}
              <div className="text-center bg-blue-50 p-3 rounded">
                <div className="text-2xl font-bold text-blue-600">{result.numerator}</div>
                <div className="border-t-2 border-blue-600 my-1"></div>
                <div className="text-2xl font-bold text-blue-600">{result.denominator}</div>
              </div>
            </div>
            
            <button
              onClick={calculate}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Calculate
            </button>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-medium text-green-900 mb-2">Result as Decimal</h4>
            <p className="text-2xl font-bold text-green-600">
              {fractionToDecimal(result).toFixed(6)}
            </p>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Conversions</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>Fraction 1 as decimal:</span>
                <span className="font-bold">{fractionToDecimal(fraction1).toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span>Fraction 2 as decimal:</span>
                <span className="font-bold">{fractionToDecimal(fraction2).toFixed(4)}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Fraction Rules</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Addition/Subtraction: Find common denominator</li>
              <li>• Multiplication: Multiply numerators and denominators</li>
              <li>• Division: Multiply by reciprocal</li>
              <li>• Always simplify to lowest terms</li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h4 className="font-medium text-yellow-900 mb-2">Common Fractions</h4>
            <div className="grid grid-cols-2 gap-2 text-sm text-yellow-800">
              <div>1/2 = 0.5</div>
              <div>1/3 ≈ 0.333</div>
              <div>1/4 = 0.25</div>
              <div>2/3 ≈ 0.667</div>
              <div>3/4 = 0.75</div>
              <div>1/5 = 0.2</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FractionCalculator;
