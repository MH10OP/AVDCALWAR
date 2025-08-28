export interface Calculator {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: string;
}

export interface CalculatorCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  calculators: Calculator[];
}
