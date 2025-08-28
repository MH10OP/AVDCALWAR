import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { calculatorCategories } from '../data/calculators';
import Icon from '../components/Icon';
import BasicCalculator from '../components/calculators/BasicCalculator';
import ScientificCalculator from '../components/calculators/ScientificCalculator';
import PercentageCalculator from '../components/calculators/PercentageCalculator';
import FractionCalculator from '../components/calculators/FractionCalculator';
import DateCalculator from '../components/calculators/DateCalculator';
import TimeCalculator from '../components/calculators/TimeCalculator';
import AgeCalculator from '../components/calculators/AgeCalculator';
import BMICalculator from '../components/calculators/BMICalculator';
import UnitConverter from '../components/calculators/UnitConverter';

const CalculatorPage: React.FC = () => {
  const { calculatorId } = useParams<{ calculatorId: string }>();
  
  let calculator;
  let category;
  
  for (const cat of calculatorCategories) {
    const calc = cat.calculators.find(c => c.id === calculatorId);
    if (calc) {
      calculator = calc;
      category = cat;
      break;
    }
  }

  const renderCalculator = () => {
    switch (calculatorId) {
      case 'calwar-basic':
        return <BasicCalculator />;
      case 'calwar-scientific':
        return <ScientificCalculator />;
      case 'calwar-percentage':
        return <PercentageCalculator />;
      case 'calwar-fraction':
        return <FractionCalculator />;
      case 'calwar-date':
        return <DateCalculator />;
      case 'calwar-time':
        return <TimeCalculator />;
      case 'calwar-age':
        return <AgeCalculator />;
      case 'calwar-bmi':
        return <BMICalculator />;
      case 'calwar-unit':
        return <UnitConverter />;
      default:
        return (
          <div className="bg-blue-500/20 border border-blue-400 rounded-lg p-6 text-center">
            <Icon name="Construction" className="text-blue-300 mx-auto mb-4" size={48} />
            <h2 className="text-xl font-semibold text-white mb-2">Calculator Coming Soon</h2>
            <p className="text-blue-200 mb-4">
              This calculator is currently under development. We'"re working hard to bring you 
              the best calculation experience possible.
            </p>
          </div>
        );
    }
  };

  if (!calculator || !category) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="text-center bg-white/20 backdrop-blur-md p-8 rounded-lg shadow-lg border border-white/20">
          <Icon name="AlertCircle" className="text-red-500 mx-auto mb-4" size={64} />
          <h1 className="text-2xl font-bold text-white mb-2">Calculator Not Found</h1>
          <p className="text-gray-200 mb-4">The calculator you'"re looking for doesn'"t exist.</p>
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-200 mb-8 bg-black/30 backdrop-blur-sm p-3 rounded-md">
        <Link to="/" className="hover:text-white">Home</Link>
        <Icon name="ChevronRight" size={16} />
        <Link to={`/category/${category.id}`} className="hover:text-white">{category.name}</Link>
        <Icon name="ChevronRight" size={16} />
        <span className="text-white font-semibold">{calculator.name}</span>
      </nav>

      {/* Calculator Header & Component */}
      <div className="bg-black/30 backdrop-blur-md rounded-lg shadow-lg p-8 mb-8 border border-white/10">
        <div className="flex items-center space-x-4 mb-6">
          <Icon name={calculator.icon} className="text-green-400" size={48} />
          <div>
            <h1 className="text-3xl font-bold text-white">{calculator.name}</h1>
            <p className="text-gray-200 mt-2">{calculator.description}</p>
          </div>
        </div>
        
        {renderCalculator()}
      </div>

      {/* Related Calculators */}
      <div className="bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-8 border border-white/20">
        <h3 className="text-xl font-semibold text-white mb-6">
          Other {category.name}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {category.calculators
            .filter(calc => calc.id !== calculator.id)
            .slice(0, 4)
            .map((calc) => (
              <Link
                key={calc.id}
                to={`/calculator/${calc.id}`}
                className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                <Icon name={calc.icon} className="text-green-400" size={24} />
                <div>
                  <h4 className="font-medium text-white">{calc.name}</h4>
                  <p className="text-sm text-gray-300">{calc.description}</p>
                </div>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CalculatorPage;
