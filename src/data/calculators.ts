import { CalculatorCategory } from '../types/calculator';

export const calculatorCategories: CalculatorCategory[] = [
  {
    id: 'calwar-x',
    name: 'CALWAR X',
    description: 'Complete collection of fully functional calculators',
    icon: 'Zap',
    calculators: [
      { id: 'calwar-basic', name: 'Basic Calculator', description: 'Standard arithmetic operations', icon: 'Calculator', category: 'calwar-x' },
      { id: 'calwar-scientific', name: 'Scientific Calculator', description: 'Advanced mathematical functions', icon: 'Sigma', category: 'calwar-x' },
      { id: 'calwar-percentage', name: 'Percentage Calculator', description: 'Calculate percentages easily', icon: 'Percent', category: 'calwar-x' },
      { id: 'calwar-fraction', name: 'Fraction Calculator', description: 'Fraction arithmetic operations', icon: 'Divide', category: 'calwar-x' },
      { id: 'calwar-date', name: 'Date Calculator', description: 'Date difference and operations', icon: 'Calendar', category: 'calwar-x' },
      { id: 'calwar-time', name: 'Time Calculator', description: 'Time calculations and conversions', icon: 'Clock', category: 'calwar-x' },
      { id: 'calwar-age', name: 'Age Calculator', description: 'Calculate exact age and duration', icon: 'User', category: 'calwar-x' },
      { id: 'calwar-bmi', name: 'BMI Calculator', description: 'Body Mass Index calculator', icon: 'Scale', category: 'calwar-x' },
      { id: 'calwar-unit', name: 'Unit Converter', description: 'Convert between different units', icon: 'ArrowLeftRight', category: 'calwar-x' }
    ]
  },
  {
    id: 'financial',
    name: 'Financial Calculators',
    description: 'Manage your finances with specialized calculators',
    icon: 'DollarSign',
    calculators: [
      { id: 'mortgage', name: 'Mortgage Calculator', description: 'Calculate monthly mortgage payments', icon: 'Home', category: 'financial' },
      { id: 'loan', name: 'Loan Calculator', description: 'Calculate loan payments and interest', icon: 'CreditCard', category: 'financial' },
      { id: 'auto-loan', name: 'Auto Loan Calculator', description: 'Calculate car loan payments', icon: 'Car', category: 'financial' },
      { id: 'compound-interest', name: 'Compound Interest Calculator', description: 'Calculate compound interest growth', icon: 'TrendingUp', category: 'financial' },
      { id: 'investment', name: 'Investment Calculator', description: 'Calculate investment returns', icon: 'BarChart3', category: 'financial' },
      { id: 'retirement', name: 'Retirement Calculator', description: 'Plan for retirement savings', icon: 'PiggyBank', category: 'financial' },
      { id: 'amortization', name: 'Amortization Calculator', description: 'Calculate loan amortization schedule', icon: 'Calculator', category: 'financial' },
      { id: 'tax', name: 'Tax Calculator', description: 'Calculate income taxes', icon: 'Receipt', category: 'financial' },
      { id: 'salary', name: 'Salary Calculator', description: 'Convert between salary formats', icon: 'Wallet', category: 'financial' },
      { id: 'tip', name: 'Tip Calculator', description: 'Calculate tips and bill splits', icon: 'Percent', category: 'financial' }
    ]
  },
  {
    id: 'health',
    name: 'Fitness and Health Calculators',
    description: 'Track and improve your health and fitness',
    icon: 'Heart',
    calculators: [
      { id: 'bmi', name: 'BMI Calculator', description: 'Calculate Body Mass Index', icon: 'Scale', category: 'health' },
      { id: 'body-fat', name: 'Body Fat Calculator', description: 'Estimate body fat percentage', icon: 'Activity', category: 'health' },
      { id: 'calorie', name: 'Calorie Calculator', description: 'Calculate daily calorie needs', icon: 'Apple', category: 'health' },
      { id: 'protein', name: 'Protein Calculator', description: 'Calculate protein requirements', icon: 'Beef', category: 'health' },
      { id: 'water', name: 'Water Intake Calculator', description: 'Calculate daily water needs', icon: 'Droplets', category: 'health' },
      { id: 'heart-rate', name: 'Target Heart Rate Calculator', description: 'Calculate target heart rate zones', icon: 'HeartPulse', category: 'health' },
      { id: 'ideal-weight', name: 'Ideal Weight Calculator', description: 'Calculate ideal body weight', icon: 'Target', category: 'health' },
      { id: 'pregnancy', name: 'Pregnancy Calculator', description: 'Calculate due date and pregnancy timeline', icon: 'Baby', category: 'health' },
      { id: 'pace', name: 'Pace Calculator', description: 'Calculate running/walking pace', icon: 'Timer', category: 'health' },
      { id: 'macro', name: 'Macro Calculator', description: 'Calculate macronutrient distribution', icon: 'PieChart', category: 'health' }
    ]
  },
  {
    id: 'math',
    name: 'Math Calculators',
    description: 'Solve mathematical problems and equations',
    icon: 'Calculator',
    calculators: [
      { id: 'basic', name: 'Basic Calculator', description: 'Standard arithmetic calculator', icon: 'Plus', category: 'math' },
      { id: 'scientific', name: 'Scientific Calculator', description: 'Advanced mathematical functions', icon: 'Sigma', category: 'math' },
      { id: 'fraction', name: 'Fraction Calculator', description: 'Calculate with fractions', icon: 'Divide', category: 'math' },
      { id: 'percentage', name: 'Percentage Calculator', description: 'Calculate percentages', icon: 'Percent', category: 'math' },
      { id: 'algebra', name: 'Algebra Calculator', description: 'Solve algebraic equations', icon: 'Variable', category: 'math' },
      { id: 'geometry', name: 'Geometry Calculator', description: 'Calculate areas, volumes, perimeters', icon: 'Triangle', category: 'math' },
      { id: 'matrix', name: 'Matrix Calculator', description: 'Matrix operations and calculations', icon: 'Grid3x3', category: 'math' },
      { id: 'statistics', name: 'Statistics Calculator', description: 'Statistical calculations', icon: 'BarChart', category: 'math' },
      { id: 'equation', name: 'Equation Solver', description: 'Solve mathematical equations', icon: 'Equal', category: 'math' },
      { id: 'graphing', name: 'Graphing Calculator', description: 'Graph mathematical functions', icon: 'LineChart', category: 'math' }
    ]
  },
  {
    id: 'other',
    name: 'Other Calculators',
    description: 'Specialized calculators for various purposes',
    icon: 'Settings',
    calculators: [
      { id: 'unit-converter', name: 'Unit Converter', description: 'Convert between different units', icon: 'ArrowLeftRight', category: 'other' },
      { id: 'currency', name: 'Currency Converter', description: 'Convert between currencies', icon: 'DollarSign', category: 'other' },
      { id: 'time', name: 'Time Calculator', description: 'Calculate time differences', icon: 'Clock', category: 'other' },
      { id: 'date', name: 'Date Calculator', description: 'Calculate date differences', icon: 'Calendar', category: 'other' },
      { id: 'age', name: 'Age Calculator', description: 'Calculate exact age', icon: 'User', category: 'other' },
      { id: 'grade', name: 'Grade Calculator', description: 'Calculate academic grades', icon: 'GraduationCap', category: 'other' },
      { id: 'fuel', name: 'Fuel Economy Calculator', description: 'Calculate fuel efficiency', icon: 'Fuel', category: 'other' },
      { id: 'paint', name: 'Paint Calculator', description: 'Calculate paint coverage', icon: 'Paintbrush', category: 'other' },
      { id: 'concrete', name: 'Concrete Calculator', description: 'Calculate concrete requirements', icon: 'Building', category: 'other' },
      { id: 'electricity', name: 'Electricity Cost Calculator', description: 'Calculate electricity costs', icon: 'Zap', category: 'other' }
    ]
  },
  {
    id: 'site',
    name: 'Calculators for Your Site',
    description: 'Embeddable calculators for websites',
    icon: 'Code',
    calculators: [
      { id: 'mortgage-widget', name: 'Mortgage Calculator Widget', description: 'Embeddable mortgage calculator', icon: 'Home', category: 'site' },
      { id: 'math-widget', name: 'Math Calculator Widget', description: 'Embeddable math calculator', icon: 'Calculator', category: 'site' },
      { id: 'love-widget', name: 'Love Calculator Widget', description: 'Fun love compatibility calculator', icon: 'Heart', category: 'site' },
      { id: 'concrete-widget', name: 'Concrete Calculator Widget', description: 'Embeddable concrete calculator', icon: 'Building', category: 'site' },
      { id: 'scientific-widget', name: 'Scientific Calculator Widget', description: 'Embeddable scientific calculator', icon: 'Sigma', category: 'site' },
      { id: 'bmi-widget', name: 'BMI Calculator Widget', description: 'Embeddable BMI calculator', icon: 'Scale', category: 'site' },
      { id: 'loan-widget', name: 'Loan Calculator Widget', description: 'Embeddable loan calculator', icon: 'CreditCard', category: 'site' },
      { id: 'calorie-widget', name: 'Calorie Calculator Widget', description: 'Embeddable calorie calculator', icon: 'Apple', category: 'site' }
    ]
  }
];
