import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import CalculatorPage from './pages/CalculatorPage';
import VantaBackground from './components/VantaBackground';

function App() {
  return (
    <Router>
      <VantaBackground />
      <div className="min-h-screen relative z-10">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:categoryId" element={<CategoryPage />} />
            <Route path="/calculator/:calculatorId" element={<CalculatorPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
