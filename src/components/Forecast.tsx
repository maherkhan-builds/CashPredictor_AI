import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';
import { IncomeData } from '../types';

const mockForecastIncome: IncomeData[] = [
  { month: 'Jul', expected: 4300, conservative: 3800 },
  { month: 'Aug', expected: 3900, conservative: 3200 },
  { month: 'Sep', expected: 4600, conservative: 4000 },
  { month: 'Oct', expected: 4100, conservative: 3500 },
  { month: 'Nov', expected: 4700, conservative: 4200 },
  { month: 'Dec', expected: 3500, conservative: 2800 }, // Risky month
];

export default function Forecast() {
  const riskyMonths = ['Dec']; // Example of risky months

  return (
    <div className="p-4">
      <h1 className="text-3xl font-display font-bold text-[--color-emerald-deep]">AI Cash Flow Forecast</h1>
      <p className="mt-2 text-gray-700">Predict your income for the coming months.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Forecast Graph */}
        <div className="bg-white rounded-2xl shadow-md p-6 lg:col-span-2">
          <h2 className="text-xl font-display font-semibold text-gray-800">Next 6 Months Income Forecast</h2>
          <p className="text-sm text-gray-500 mt-1">Expected vs. Conservative Projections</p>
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockForecastIncome}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="expected" stroke="var(--color-mint-soft)" fill="var(--color-mint-soft)" fillOpacity={0.3} name="Expected Income" />
                <Area type="monotone" dataKey="conservative" stroke="var(--color-amber-warm)" fill="var(--color-amber-warm)" fillOpacity={0.3} name="Conservative Income" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Forecast Summary Cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-gray-800">Next 30 Days</h3>
              <TrendingUp className="text-[--color-emerald-deep]" size={20} />
            </div>
            <p className="text-2xl font-bold text-[--color-emerald-deep] mt-2">$4,300 <span className="text-lg text-gray-600">expected</span></p>
            <p className="text-md text-gray-500">$3,800 conservative</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-gray-800">Next 60 Days</h3>
              <TrendingUp className="text-[--color-blue-royal]" size={20} />
            </div>
            <p className="text-2xl font-bold text-[--color-blue-royal] mt-2">$3,900 <span className="text-lg text-gray-600">expected</span></p>
            <p className="text-md text-gray-500">$3,200 conservative</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-gray-800">Next 90 Days</h3>
              <TrendingUp className="text-[--color-amber-warm]" size={20} />
            </div>
            <p className="text-2xl font-bold text-[--color-amber-warm] mt-2">$4,600 <span className="text-lg text-gray-600">expected</span></p>
            <p className="text-md text-gray-500">$4,000 conservative</p>
          </div>
        </div>
      </div>

      {/* Risky Months and AI Explanation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center space-x-2 text-[--color-amber-warm]">
            <AlertTriangle size={20} />
            <h2 className="text-xl font-display font-semibold">Risky Months Ahead</h2>
          </div>
          <p className="text-sm text-gray-500 mt-1">Months where conservative forecast is significantly lower.</p>
          <ul className="mt-4 space-y-2">
            {riskyMonths.length > 0 ? (
              riskyMonths.map((month) => (
                <li key={month} className="flex items-center space-x-2 text-gray-700">
                  <AlertTriangle size={16} className="text-[--color-amber-warm]" />
                  <span>{month}: Projected income significantly lower than average.</span>
                </li>
              ))
            ) : (
              <li className="flex items-center space-x-2 text-gray-700">
                <CheckCircle size={16} className="text-[--color-mint-soft]" />
                <span>No significant risky months detected in the near future.</span>
              </li>
            )}
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-display font-semibold text-gray-800">AI Explanation</h2>
          <p className="text-sm text-gray-500 mt-1">Understanding your forecast.</p>
          <p className="mt-4 text-gray-700">
            "The forecast for December shows a conservative income of $2,800, primarily due to a historical pattern of reduced client projects during the holiday season and a recent delay in payment from 'Client X'. We recommend adjusting your savings target to account for this potential dip."
          </p>
        </div>
      </div>
    </div>
  );
}
