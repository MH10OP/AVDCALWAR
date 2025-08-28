import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { calculatorCategories } from '../data/calculators';
import CalculatorCard from '../components/CalculatorCard';
import Icon from '../components/Icon';

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const category = calculatorCategories.find(cat => cat.id === categoryId);

  if (!category) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center bg-white/20 backdrop-blur-md p-8 rounded-lg shadow-lg border border-white/20">
          <Icon name="AlertCircle" className="text-red-500 mx-auto mb-4" size={64} />
          <h1 className="text-2xl font-bold text-white mb-2">Category Not Found</h1>
          <p className="text-gray-200 mb-4">The calculator category you'"re looking for doesn'"t exist.</p>
          <Link
            to="/"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Icon name="Home" size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-200 mb-8 bg-black/30 backdrop-blur-sm p-3 rounded-md">
        <Link to="/" className="hover:text-white">Home</Link>
        <Icon name="ChevronRight" size={16} />
        <span className="text-white font-semibold">{category.name}</span>
      </nav>

      {/* Category Header */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-8 mb-8 border border-white/20">
        <div className="flex items-center space-x-4 mb-4">
          <Icon name={category.icon} className="text-green-400" size={48} />
          <div>
            <h1 className="text-3xl font-bold text-white">{category.name}</h1>
            <p className="text-gray-200 mt-2">{category.description}</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 text-sm text-gray-300">
          <span className="flex items-center space-x-1">
            <Icon name="Calculator" size={16} />
            <span>{category.calculators.length} calculators available</span>
          </span>
        </div>
      </div>

      {/* Calculators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.calculators.map((calculator) => (
          <CalculatorCard key={calculator.id} calculator={calculator} />
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
