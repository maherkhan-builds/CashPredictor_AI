import { useNavigate } from 'react-router-dom';
import { ArrowRight, DollarSign, FileText, Banknote } from 'lucide-react';

export default function Onboarding() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[--color-off-white] p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center">
        <h1 className="text-4xl font-display font-bold text-[--color-emerald-deep]">Welcome to CashPredictor!</h1>
        <p className="mt-4 text-xl text-gray-700">Your AI-powered financial partner for freelancers.</p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center p-4 bg-[--color-off-white] rounded-xl shadow-sm">
            <DollarSign className="text-[--color-mint-soft]" size={40} />
            <h3 className="font-semibold text-lg mt-3">Track Income</h3>
            <p className="text-sm text-gray-600 mt-1">Effortlessly monitor all your earnings.</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-[--color-off-white] rounded-xl shadow-sm">
            <FileText className="text-[--color-blue-royal]" size={40} />
            <h3 className="font-semibold text-lg mt-3">Forecast Cash Flow</h3>
            <p className="text-sm text-gray-600 mt-1">Predict future income with AI accuracy.</p>
          </div>
          <div className="flex flex-col items-center p-4 bg-[--color-off-white] rounded-xl shadow-sm">
            <Banknote className="text-[--color-amber-warm]" size={40} />
            <h3 className="font-semibold text-lg mt-3">Smart Savings</h3>
            <p className="text-sm text-gray-600 mt-1">Build your buffer with intelligent strategies.</p>
          </div>
        </div>

        <button
          onClick={handleGetStarted}
          className="mt-10 inline-flex items-center space-x-2 bg-[--color-emerald-deep] text-white text-lg py-3 px-8 rounded-xl hover:bg-opacity-90 transition-opacity"
        >
          <span>Get Started</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}
