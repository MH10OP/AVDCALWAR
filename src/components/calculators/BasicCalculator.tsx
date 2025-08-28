import React, { useState } from 'react';
import Icon from '../Icon';

const BasicCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);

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
      case '=':
        return secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation);
      setDisplay(String(newValue));
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  const Button: React.FC<{ onClick: () => void; className?: string; children: React.ReactNode }> = ({
    onClick,
    className = '',
    children
  }) => (
    <button
      onClick={onClick}
      className={`h-16 text-xl font-semibold rounded-lg transition-colors ${className}`}
    >
      {children}
    </button>
  );

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md mx-auto">
      <div className="mb-4">
        <div className="bg-gray-900 text-white p-4 rounded-lg text-right text-3xl font-mono">
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-3">
        <Button
          onClick={clear}
          className="bg-red-500 hover:bg-red-600 text-white col-span-2"
        >
          Clear
        </Button>
        <Button
          onClick={() => setDisplay(display.slice(0, -1) || '0')}
          className="bg-gray-300 hover:bg-gray-400 text-gray-800"
        >
          <Icon name="Delete" size={20} />
        </Button>
        <Button
          onClick={() => performOperation('÷')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          ÷
        </Button>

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
          onClick={() => performOperation('×')}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          ×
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
          className="bg-gray-200 hover:bg-gray-300 text-gray-800 col-span-2"
        >
          0
        </Button>
        <Button
          onClick={inputDot}
          className="bg-gray-200 hover:bg-gray-300 text-gray-800"
        >
          .
        </Button>
        <Button
          onClick={handleEquals}
          className="bg-green-500 hover:bg-green-600 text-white"
        >
          =
        </Button>
      </div>
    </div>
  );
};

export default BasicCalculator;
