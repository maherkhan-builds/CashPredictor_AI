import { PiggyBank, Target, TrendingUp, DollarSign, Lightbulb } from 'lucide-react';
import { SavingsGoal } from '../types';

const mockSavingsGoals: SavingsGoal[] = [
  { id: '1', name: 'Emergency Fund', targetAmount: 6000, savedAmount: 3500, dueDate: '2026-12-31' },
  { id: '2', name: 'New Laptop', targetAmount: 1500, savedAmount: 800, dueDate: '2026-09-30' },
  { id: '3', name: 'Retirement', targetAmount: 50000, savedAmount: 12000, dueDate: '2040-01-01' },
];

export default function Savings() {
  const bufferReserveTarget = 2500; // Mock target
  const currentBuffer = 1800; // Mock current amount
  const emergencyFundAllocation = 1000; // Mock allocation

  const bufferProgress = Math.min(100, (currentBuffer / bufferReserveTarget) * 100);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-display font-bold text-[--color-emerald-deep]">Savings Strategies</h1>
      <p className="mt-2 text-gray-700">Smart recommendations to build your financial buffer.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Savings Goals */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-display font-semibold text-gray-800">Your Savings Goals</h2>
            <Target className="text-[--color-blue-royal]" size={24} />
          </div>
          <p className="text-sm text-gray-500 mt-1">Track progress towards your financial targets.</p>
          <div className="mt-4 space-y-4">
            {mockSavingsGoals.map((goal) => (
              <div key={goal.id} className="bg-[--color-off-white] p-4 rounded-xl shadow-sm">
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold text-gray-800">{goal.name}</h3>
                  <span className="text-sm text-gray-600">{((goal.savedAmount / goal.targetAmount) * 100).toFixed(0)}% saved</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-[--color-mint-soft] h-2 rounded-full"
                    style={{ width: `${(goal.savedAmount / goal.targetAmount) * 100}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">${goal.savedAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()} (Target by {new Date(goal.dueDate).toLocaleDateString()})</p>
              </div>
            ))}
          </div>
          <button className="mt-6 w-full bg-[--color-emerald-deep] text-white py-2 px-4 rounded-xl hover:bg-opacity-90 transition-opacity">
            Add New Goal
          </button>
        </div>

        {/* Buffer Reserve & Emergency Fund */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-gray-800">Buffer Reserve</h3>
              <PiggyBank className="text-[--color-mint-soft]" size={20} />
            </div>
            <p className="text-sm text-gray-500 mt-1">Your safety net for irregular income.</p>
            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className="bg-[--color-mint-soft] h-3 rounded-full"
                style={{ width: `${bufferProgress}%` }}
              ></div>
            </div>
            <p className="text-md font-bold text-[--color-emerald-deep] mt-2">${currentBuffer.toLocaleString()} / ${bufferReserveTarget.toLocaleString()}</p>
            <p className="text-sm text-gray-500 mt-1">{bufferProgress.toFixed(0)}% of target achieved</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-display font-semibold text-gray-800">Emergency Fund Allocation</h3>
              <DollarSign className="text-[--color-amber-warm]" size={20} />
            </div>
            <p className="text-sm text-gray-500 mt-1">Recommended allocation for low cash months.</p>
            <p className="text-3xl font-bold text-[--color-amber-warm] mt-4">${emergencyFundAllocation.toLocaleString()}</p>
            <p className="text-sm text-gray-600 mt-1">Recommended by AI for next low cash month.</p>
          </div>
        </div>
      </div>

      {/* AI Savings Recommendations */}
      <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
        <div className="flex items-center space-x-2 text-[--color-emerald-deep]">
          <Lightbulb size={20} />
          <h2 className="text-xl font-display font-semibold">AI Savings Recommendations</h2>
        </div>
        <p className="text-sm text-gray-500 mt-1">Intelligent strategies to optimize your savings.</p>
        <div className="mt-4 space-y-4">
          <div className="bg-[--color-off-white] p-4 rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-800">High-Income Month Strategy</h3>
            <p className="text-gray-700 mt-1">
              "Based on your projected surplus in September, we recommend increasing your buffer reserve contribution by $500. This will help you reach your emergency fund goal faster."
            </p>
            <button className="mt-3 text-[--color-blue-royal] text-sm font-medium hover:underline">Implement Suggestion</button>
          </div>
          <div className="bg-[--color-off-white] p-4 rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-800">Upcoming Low Cash Month Alert</h3>
            <p className="text-gray-700 mt-1">
              "Your forecast indicates a potential low cash month in December. Consider allocating an additional $300 from your November income to your emergency fund to mitigate the impact."
            </p>
            <button className="mt-3 text-[--color-blue-royal] text-sm font-medium hover:underline">Prepare Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}
