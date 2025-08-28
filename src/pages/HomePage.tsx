import React from 'react';
import { calculatorCategories } from '../data/calculators';
import CategoryCard from '../components/CategoryCard';
import Icon from '../components/Icon';

const HomePage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <Icon name="Zap" className="text-green-400" size={64} />
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 [text-shadow:0_4px_8px_rgba(0,0,0,0.5)]">
          AVD CALWAR
        </h1>
        <p className="text-xl text-gray-200 max-w-3xl mx-auto [text-shadow:0_2px_4px_rgba(0,0,0,0.5)]">
          Your ultimate destination for a comprehensive collection of calculators. 
          From finance and health to complex math and specialized tools, get accurate computations for everything.
        </p>
      </div>

      <div className="max-w-3xl mx-auto w-full space-y-8">
        {calculatorCategories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-lg shadow-lg p-8 border border-white/20">
        <div className="text-center">
          <Icon name="Sparkles" className="text-yellow-400 mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold text-white mb-4">
            Why Choose Our Calculator Suite?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            <div className="text-center">
              <Icon name="Zap" className="text-blue-400 mx-auto mb-3" size={40} />
              <h3 className="text-lg font-semibold text-white mb-2">Fast & Accurate</h3>
              <p className="text-gray-300">Lightning-fast calculations with precision you can trust</p>
            </div>
            <div className="text-center">
              <Icon name="Smartphone" className="text-green-400 mx-auto mb-3" size={40} />
              <h3 className="text-lg font-semibold text-white mb-2">Mobile Friendly</h3>
              <p className="text-gray-300">Optimized for all devices - desktop, tablet, and mobile</p>
            </div>
            <div className="text-center">
              <Icon name="Shield" className="text-purple-400 mx-auto mb-3" size={40} />
              <h3 className="text-lg font-semibold text-white mb-2">Secure & Private</h3>
              <p className="text-gray-300">Your calculations are processed locally and never stored</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
