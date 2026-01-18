import React from 'react';
import { Shield, Twitter, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const links = {
    product: ['How It Works', 'Advisors', 'Investors', 'Pricing'],
    company: ['About', 'Blog', 'Careers', 'Press'],
    legal: ['Privacy Policy', 'Terms of Service', 'Compliance', 'SEBI Registration'],
    support: ['Help Center', 'Contact Us', 'FAQs', 'Status']
  };

  return (
    <footer className="bg-[#0F172A] text-gray-300">
      <div className="max-w-7xl mx-auto px-[24px] py-[14px]">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2B7FFF] to-[#0F1F3A] flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl text-white">RA Hub</span>
            </div>
            <p className="text-sm text-gray-400 mb-4 max-w-xs">
              India's first transparent trading advisor platform. Building trust through system-driven accountability.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white mb-3 text-sm">Product</h4>
            <ul className="space-y-2">
              {links.product.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-3 text-sm">Company</h4>
            <ul className="space-y-2">
              {links.company.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-3 text-sm">Legal</h4>
            <ul className="space-y-2">
              {links.legal.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white mb-3 text-sm">Support</h4>
            <ul className="space-y-2">
              {links.support.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-sm hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-6 border-t border-gray-800">
          <div className="bg-amber-900/20 border border-amber-700/30 rounded-lg p-3 mb-4">
            <p className="text-xs text-amber-200">
              <strong>Disclaimer:</strong> RA Hub is a technology platform that connects investors with SEBI-registered investment advisors. 
              RA Hub does not provide investment advice. All investment decisions are made by individual investors based on their own 
              research and judgment. Past performance is not indicative of future results. Please read all scheme-related documents carefully.
            </p>
          </div>

          <div className="text-center text-xs text-gray-500">
            <p>© 2026 RA Hub. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}