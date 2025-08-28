import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon';

const Header: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="bg-black/20 backdrop-blur-md border-b border-white/10 sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Icon name="Zap" className="text-green-400" size={32} />
            <h1 className="text-xl font-bold text-white">AVD CALWAR</h1>
          </Link>
          
          {!isHome && (
            <Link
              to="/"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <Icon name="Home" size={20} />
              <span>Home</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
