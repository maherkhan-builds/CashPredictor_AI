import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { Gauge, TrendingUp, DollarSign, Wallet, Percent } from 'lucide-react';
import { ForecastData, IncomeData, ExpenseData } from '../types';

const mockIncomeData: IncomeData[] = [
  { month: 'Jan', expected: 4000, conservative: 3500 },
  { month: 'Feb', expected: 4200, conservative: 3800 },
  { month: 'Mar', expected: 3800, conservative: 3200 },
  { month: 'Apr', expected: 4500, conservative: 4000 },
  { month: 'May', expected: 4100, conservative: 3600 },
  { month: 'Jun', expected: 4800, conservative: 4300 },
];

const mockExpenseData: ExpenseData[] = [
  { month: 'Jan', fixed: 1500, variable: 800 },
  { month: 'Feb', fixed: 1500, variable: 700 },
  { month: 'Mar', fixed: 1500, variable: 900 },
  { month: 'Apr', fixed: 1500, variable: 750 },
  { month: 'May', fixed: 1500, variable: 850 },
  { month: 'Jun', fixed: 1500, variable: 700 },
];

const mockForecastData: ForecastData[] = [
  { month: 'Jul', predictedIncome: 4300, predictedExpenses: 2300, surplusShortfall: 2000 },
  { month: 'Aug', predictedIncome: 3900, predictedExpenses: 2200, surplusShortfall: 1700 },
  { month: 'Sep', predictedIncome: 4600, predictedExpenses: 2400, surplusShortfall: 2200 },
];

export default function Dashboard() {
  const incomeStabilityScore = 78; // Mock score
  const forecastConfidence = 85; // Mock percentage

  return (
    <div className="p-4">
      <h1 className="text-3xl font-display font-bold text-[--color-emerald-deep]">Dashboard</h1>
      <p className="mt-2 text-gray-700">Your financial overview at a glance.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {/* Cash Flow Summary Card */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold text-gray-800">Monthly Cash Flow</h2>
            <DollarSign className="text-[--color-emerald-deep]" size={24} />
          </div>
          <p className="text-sm text-gray-500 mt-1">Income vs. Expenses (Last 6 Months)</p>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockIncomeData.map((d, i) => ({ month: d.month, income: d.expected, expenses: mockExpenseData[i].fixed + mockExpenseData[i].variable }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="var(--color-mint-soft)" name="Income" />
                <Bar dataKey="expenses" fill="var(--color-amber-warm)" name="Expenses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Forecast Confidence Meter */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center">
          <Gauge className="text-[--color-blue-royal]" size={48} />
          <h2 className="text-xl font-display font-semibold text-gray-800 mt-4">Forecast Confidence</h2>
          <p className="text-5xl font-bold text-[--color-blue-royal] mt-2">{forecastConfidence}<span className="text-3xl">%</span></p>
          <p className="text-sm text-gray-500 mt-2 text-center">How reliable our AI predictions are for your cash flow.</p>
        </div>

        {/* Income Stability Score */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center justify-center">
          <TrendingUp className="text-[--color-emerald-deep]" size={48} />
          <h2 className="text-xl font-display font-semibold text-gray-800 mt-4">Income Stability Score</h2>
          <p className="text-5xl font-bold text-[--color-emerald-deep] mt-2">{incomeStabilityScore}<span className="text-3xl">/100</span></p>
          <p className="text-sm text-gray-500 mt-2 text-center">Measures the consistency of your monthly income.</p>
        </div>

        {/* Projected Cash Flow Graph */}
        <div className="bg-white rounded-2xl shadow-md p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold text-gray-800">Projected Cash Flow</h2>
            <Wallet className="text-[--color-blue-royal]" size={24} />
          </div>
          <p className="text-sm text-gray-500 mt-1">Next 3 Months Forecast</p>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockForecastData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="predictedIncome" stroke="var(--color-mint-soft)" name="Predicted Income" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="predictedExpenses" stroke="var(--color-amber-warm)" name="Predicted Expenses" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="surplusShortfall" stroke="var(--color-blue-royal)" name="Surplus/Shortfall" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Card - Example */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-display font-semibold text-gray-800">AI Insight</h2>
              <Percent className="text-[--color-amber-warm]" size={24} />
            </div>
            <p className="text-sm text-gray-500 mt-1">Actionable advice from your AI assistant.</p>
            <p className="mt-4 text-gray-700">
              "Your income volatility has slightly increased over the last quarter. Consider setting aside an additional 5% of your high-income months to build a stronger buffer."
            </p>
          </div>
          <button className="mt-6 w-full bg-[--color-blue-royal] text-white py-2 px-4 rounded-xl hover:bg-opacity-90 transition-opacity">
            View Detailed Report
          </button>
        </div>
      </div>
    </div>
  );
}
