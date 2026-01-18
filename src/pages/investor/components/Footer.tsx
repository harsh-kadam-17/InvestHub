import { TrendingUp, AlertTriangle } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 mt-20">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-12">
        {/* Disclaimer */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-white mb-2">Risk Disclaimer</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Trading and investing involves substantial risk of loss and is not suitable for every investor. 
                Past performance is not indicative of future results. The valuation of assets may fluctuate, 
                and as a result, you may lose more than your original investment. Before trading, carefully 
                consider your financial situation and risk tolerance. InvestHub is not a SEBI registered platform.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">InvestHub</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              Empowering investors to make informed decisions by connecting them with top-rated trading advisors.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Advisors</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Rankings</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Compare</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Categories</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-white mb-4">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Help Center</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Trading Guide</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">FAQs</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Insights Blog</a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Terms & Conditions</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Cookie Policy</a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors">Disclaimer</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-slate-500">
              © 2026 InvestHub. All rights reserved.
            </p>
            <p className="text-slate-500 text-center">
              Investment advice is provided for educational purposes only. Always conduct your own research.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
