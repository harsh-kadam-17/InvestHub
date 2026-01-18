import { motion } from 'framer-motion';

// ...existing code...


export function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
      
      // Adjust for fixed header
      setTimeout(() => {
        const yOffset = -100;
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }, 0);
    }
  };

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'Problem', id: 'problem' },
    { label: 'Solution', id: 'solution' },
    { label: 'How It Works', id: 'how-it-works' },
    { label: 'Performance', id: 'performance' },
    { label: 'Advisors', id: 'advisors' }
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/5 backdrop-blur-lg border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity group"
          >
            {/* Custom RA Hub Logo */}
            <div className="flex items-center gap-2.5">
              {/* Icon - Upward Trending Chart */}
              <div className="relative w-9 h-9 bg-[#2B7FFF] rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Upward trending line chart */}
                  <path 
                    d="M3 17L8 12L12 15L21 6" 
                    stroke="white" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                  <path 
                    d="M16 6H21V11" 
                    stroke="white" 
                    strokeWidth="2.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              
              {/* Text - Matching exact blue color */}
              <span className="text-xl font-bold tracking-tight text-[#2B7FFF] transition-colors">
                InvestHub
              </span>
            </div>
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSection(item.id)}
                className="transition-colors text-sm font-medium relative group text-white/90 hover:text-white"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#2B7FFF] group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:block px-6 py-2.5 rounded-lg transition-all text-sm font-medium text-white hover:bg-white/10 backdrop-blur-sm border border-white/20"
            >
              Sign In
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-gradient-to-r from-[#2B7FFF] to-[#1E40AF] text-white rounded-lg hover:shadow-lg hover:shadow-[#2B7FFF]/50 transition-all text-sm font-medium"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  );
}