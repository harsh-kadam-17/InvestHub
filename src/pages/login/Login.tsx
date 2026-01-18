import { useNavigate } from 'react-router-dom';
import { TrendingUp, User, ShieldCheck } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (role: 'investor' | 'advisor') => {
    if (role === 'investor') {
      navigate('/investor');
    } else {
      navigate('/advisor');
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
            <TrendingUp className="text-white w-7 h-7" />
          </div>
          <h1 className="text-3xl font-bold text-white">InvestHub</h1>
          <p className="text-slate-400 mt-2 text-center">Select your portal to continue</p>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => handleLogin('investor')}
            className="w-full group flex items-center gap-4 p-4 bg-slate-800 hover:bg-blue-600/10 border border-slate-700 hover:border-blue-500 rounded-2xl transition-all text-left"
          >
            <div className="w-12 h-12 bg-blue-500/10 group-hover:bg-blue-500/20 rounded-xl flex items-center justify-center transition-colors">
              <User className="text-blue-400 w-6 h-6" />
            </div>
            <div>
              <div className="text-white font-bold">Login as Investor</div>
              <div className="text-slate-500 text-sm">Follow advisors and copy trades</div>
            </div>
          </button>

          <button 
            onClick={() => handleLogin('advisor')}
            className="w-full group flex items-center gap-4 p-4 bg-slate-800 hover:bg-purple-600/10 border border-slate-700 hover:border-purple-500 rounded-2xl transition-all text-left"
          >
            <div className="w-12 h-12 bg-purple-500/10 group-hover:bg-purple-500/20 rounded-xl flex items-center justify-center transition-colors">
              <ShieldCheck className="text-purple-400 w-6 h-6" />
            </div>
            <div>
              <div className="text-white font-bold">Login as Advisor</div>
              <div className="text-slate-500 text-sm">Publish signals and build trust</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}