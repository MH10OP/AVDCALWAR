import React from 'react';
import { Link } from 'react-router-dom';
import { CalculatorCategory } from '../types/calculator';
import Icon from './Icon';

interface CategoryCardProps {
  category: CalculatorCategory;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <Link
      to={`/category/${category.id}`}
      className="block p-6 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg hover:shadow-xl transition-all border border-white/20 hover:bg-white/20"
    >
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <Icon name={category.icon} className="text-green-400" size={40} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white mb-1">
            {category.name}
          </h3>
          <p className="text-gray-300 text-sm">
            {category.description}
          </p>
          <p className="text-green-400 text-sm mt-2">
            {category.calculators.length} calculators available
          </p>
        </div>
        <Icon name="ChevronRight" className="text-gray-300" size={20} />
      </div>
    </Link>
  );
};

export default CategoryCard;
