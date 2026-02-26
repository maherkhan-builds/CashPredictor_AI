export interface IncomeData {
  month: string;
  expected: number;
  conservative: number;
}

export interface ExpenseData {
  month: string;
  fixed: number;
  variable: number;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
}

export interface Invoice {
  id: string;
  client: string;
  amount: number;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
}

export interface ForecastData {
  month: string;
  predictedIncome: number;
  predictedExpenses: number;
  surplusShortfall: number;
}

export interface SavingsGoal {
  id: string;
  name: string;
  targetAmount: number;
  savedAmount: number;
  dueDate: string;
}
