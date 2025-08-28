import React, { useState } from 'react';
import Icon from '../Icon';

const ScientificCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [isRadians, setIsRadians] = useState(true);

  const inputNumber = (num: string) => {
    if (waitingForNewValue) {
      setDisplay(num);
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const inputDot = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      case '^':
        return Math.pow(firstValue, secondValue);
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const performScientificOperation = (op: string) => {
    const value = parseFloat(display);
    let result: number;

    switch (op) {
      case 'sin':
        result = Math.sin(isRadians ? value : (value * Math.PI) / 180);
        break;
      case 'cos':
        result = Math.cos(isRadians ? value : (value * Math.PI) / 180);
        break;
      case 'tan':
        result = Math.tan(isRadians ? value : (value * Math.PI) / 180);
        break;
      case 'log':
        result = Math.log10(value);
        break;
      case 'ln':
        result = Math.log(value);
        break;
      case 'sqrt':
        result = Math.sqrt(value);
        break;
      case '1/x':
        result = 1 / value;
        break;
      case 'x²':
        result = value * value;
        break;
      case '±':
        result = -value;
        break;
      case 'π':
        result = Math.PI;
        break;
      case 'e':
        result = Math.E;
        break;
      default:
        return;
    }

    setDisplay(String(result));
    setWaitingForNewValue(true);
  };

  const Button: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode }> = ({
    onClick,
    className = '',
    children
  }) => (
    <button
      onClick={onClick}
      className={`h-12 text-sm font-semibold rounded-lg transition-colors ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl mx-auto">
      <div className="mb-4">
        <div className="bg-gray-900 text-white p-4 rounded-lg text-right text-2xl font-mono">
          {display}
        </div>
        <div className="flex justify-between items-center mt-2">
          <div className="text-sm text-gray-600">
            Mode: {isRadians ? 'Radians' : 'Degrees'}
          </div>
          <button
            onClick={() => setIsRadians(!isRadians)}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600"
          >
            {isRadians ? 'RAD' : 'DEG'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-6 gap-2">
        {/* Row 1 - Functions */}
        <Button
          onClick={() => performScientificOperation('sin')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          sin
        </Button>
        <Button
          onClick={() => performScientificOperation('cos')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          cos
        </Button>
        <Button
          onClick={() => performScientificOperation('tan')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          tan
        </Button>
        <Button
          onClick={() => performScientificOperation('log')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          log
        </Button>
        <Button
          onClick={() => performScientificOperation('ln')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          ln
        </Button>
        <Button
          onClick={clear}
          className="bg-red-500 hover:bg-red-600 text-white"
        >
          C
        </Button>

        {/* Row 2 - More Functions */}
        <Button
          onClick={() => performScientificOperation('sqrt')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          √
        </Button>
        <Button
          onClick={() => performScientificOperation('x²')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          x²
        </Button>
        <Button
          onClick={() => performOperation('^')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          x^y
        </Button>
        <Button
          onClick={() => performScientificOperation('1/x')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          1/x
        </Button>
        <Button
          onClick={() => performScientificOperation('±')}
          className="bg-purple-500 hover:bg-purple-600 text-white"
        >
          ±
        </Button>
        <Button
          onClick={() => setDisplay(display.slice(0, -1) || '0')}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800"
        >
          ⌫
        </Button>

        {/* Row 3 - Constants and operators */}
        <Button
          onClick={() => setDisplay(String(Math.PI))}
          className="bg-green-500 hover:bg-green-600 text-white"
        >
          π
        </Button>
        <Button
          onClick={() => setDisplay(String(Math.E))}
          className="bg-green-500 hover:bg-green-600 text-white"
        >
          e
        </Button>
        <Button
          onClick={() => inputNumber('(')}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800"
        >
          (
        </Button>
        <Button
          onClick={() => inputNumber(')')}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800"
        >
          )
        </Button>
        <Button
          onClick={() => performOperation('÷')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          ÷
        </Button>
        <Button
          onClick={() => performOperation('×')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          ×
        </Button>

        {/* Rows 4-6 - Numbers and basic operations */}
        <Button
          onClick={() => inputNumber('7')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          7
        </Button>
        <Button
          onClick={() => inputNumber('8')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          8
        </Button>
        <Button
          onClick={() => inputNumber('9')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          9
        </Button>
        <Button
          onClick={() => inputNumber('4')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          4
        </Button>
        <Button
          onClick={() => inputNumber('5')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          5
        </Button>
        <Button
          onClick={() => inputNumber('6')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          6
        </Button>

        <Button
          onClick={() => performOperation('-')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          -
        </Button>
        <Button
          onClick={() => inputNumber('1')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          1
        </Button>
        <Button
          onClick={() => inputNumber('2')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          2
        </Button>
        <Button
          onClick={() => inputNumber('3')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          3
        </Button>
        <Button
          onClick={() => performOperation('+')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          +
        </Button>
        <Button
          onClick={() => inputNumber('0')}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          0
        </Button>

        <Button
          onClick={inputDot}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 col-span-2"
        >
          .
        </Button>
        <Button
          onClick={() => {
            const inputValue = parseFloat(display);
            if (previousValue !== null && operation) {
              const newValue = calculate(previousValue, inputValue, operation);
              setDisplay(String(newValue));
              setPreviousValue(null);
              setOperation(null);
              setWaitingForNewValue(true);
            }
          }}
          className="bg-green-500 hover:bg-green-600 text-white col-span-3"
        >
          =
        </Button>
      </div>
    </div>
  );
};

export default ScientificCalculator;
