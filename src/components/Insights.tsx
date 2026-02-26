import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { TrendingDown, TrendingUp, BarChart2, Lightbulb } from 'lucide-react';
import { ExpenseData } from '../types';

const mockExpenseCategories = [
  { name: 'Housing', value: 1200, color: '#2563EB' }, // Royal Blue
  { name: 'Food', value: 600, color: '#065F46' },    // Deep Emerald
  { name: 'Transport', value: 300, color: '#34D399' }, // Soft Mint
  { name: 'Utilities', value: 200, color: '#F59E0B' }, // Warm Amber
  { name: 'Entertainment', value: 400, color: '#EF4444' }, // Red for contrast
  { name: 'Other', value: 250, color: '#6B7280' },    // Gray
];

const mockBurnRateData: ExpenseData[] = [
  { month: 'Jan', fixed: 1500, variable: 800 },
  { month: 'Feb', fixed: 1500, variable: 700 },
  { month: 'Mar', fixed: 1500, variable: 900 },
  { month: 'Apr', fixed: 1500, variable: 750 },
  { month: 'May', fixed: 1500, variable: 850 },
  { month: 'Jun', fixed: 1500, variable: 700 },
];

export default function Insights() {
  const totalExpenses = mockExpenseCategories.reduce((sum, item) => sum + item.value, 0);
  const averageBurnRate = mockBurnRateData.reduce((sum, item) => sum + item.fixed + item.variable, 0) / mockBurnRateData.length;

  return (
    <div className="p-4">
      <h1 className="text-3xl font-display font-bold text-[--color-emerald-deep]">Financial Insights & Reports</h1>
      <p className="mt-2 text-gray-700">Deep dive into your financial health.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Expense Categorization Pie Chart */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold text-gray-800">Expense Categories</h2>
            <BarChart2 className="text-[--color-blue-royal]" size={24} />
          </div>
          <p className="text-sm text-gray-500 mt-1">Breakdown of your spending.</p>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={mockExpenseCategories}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {mockExpenseCategories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-lg font-semibold text-gray-800 text-center mt-4">Total: ${totalExpenses.toLocaleString()}</p>
        </div>

        {/* Burn Rate Analysis */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold text-gray-800">Burn Rate Analysis</h2>
            <TrendingDown className="text-[--color-amber-warm]" size={24} />
          </div>
          <p className="text-sm text-gray-500 mt-1">How quickly you're spending your funds.</p>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockBurnRateData.map(d => ({ month: d.month, total: d.fixed + d.variable }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                <Bar dataKey="total" fill="var(--color-amber-warm)" name="Total Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-lg font-semibold text-gray-800 text-center mt-4">Average Monthly Burn Rate: ${averageBurnRate.toFixed(2)}</p>
        </div>
      </div>

      {/* AI Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 text-[--color-emerald-deep]">
            <Lightbulb size={20} />
            <h3 className="text-xl font-display font-semibold">Spending Trend Alert</h3>
          </div>
          <p className="text-sm text-gray-500 mt-1">Insights into your expense patterns.</p>
          <p className="mt-4 text-gray-700">
            "Your variable expenses, particularly in the 'Entertainment' category, have shown a 15% increase over the last two months. Consider setting a budget for this category to maintain your savings goals."
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 text-[--color-blue-royal]">
            <Lightbulb size={20} />
            <h3 className="text-xl font-display font-semibold">Income Volatility Report</h3>
          </div>
          <p className="text-sm text-gray-500 mt-1">Understanding your income consistency.</p>
          <p className="mt-4 text-gray-700">
            "Your income stability score is 78/100, indicating moderate volatility. While you have consistent anchor clients, a significant portion of your income comes from one-off projects. Diversifying your client base could further improve stability."
          </p>
        </div>
      </div>
    </div>
  );
}
