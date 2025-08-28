import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator } from '../types/calculator';
import Icon from './Icon';

interface CalculatorCardProps {
  calculator: Calculator;
}

const CalculatorCard: React.FC<CalculatorCardProps> = ({ calculator }) => {
  return (
    <Link
      to={`/calculator/${calculator.id}`}
      className="block p-4 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-xl transition-all border border-white/20 hover:bg-white/20"
    >
      <div className="flex items-center space-x-3">
        <div className="flex-shrink-0">
          <Icon name={calculator.icon} className="text-green-400" size={32} />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-md font-semibold text-white mb-1">
            {calculator.name}
          </h4>
          <p className="text-gray-300 text-sm">
            {calculator.description}
          </p>
        </div>
        <Icon name="ExternalLink" className="text-gray-300" size={16} />
      </div>
    </Link>
  );
};

export default CalculatorCard;
