import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { X, AlertTriangle, Edit, Eye } from 'lucide-react';

export function ProblemSection() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const problems = [
    {
      icon: Edit,
      text: 'Advisors can edit or delete losing trades',
      color: 'text-red-600'
    },
    {
      icon: AlertTriangle,
      text: 'Fake accuracy and cherry-picked profits',
      color: 'text-orange-600'
    },
    {
      icon: Eye,
      text: 'No fair comparison between advisors',
      color: 'text-amber-600'
    },
    {
      icon: X,
      text: 'Investors lose money and trust',
      color: 'text-red-700'
    }
  ];

  return (
    <div id="problem" ref={ref} className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-4 py-2 bg-[#0F172A]/60 backdrop-blur-sm border border-[#2B7FFF]/30 text-[#2B7FFF] rounded-full text-sm mb-6">
              The Problem
            </div>
            <h2 className="text-4xl lg:text-5xl mb-6 text-white">
              Why RA Hub Exists
            </h2>
            <p className="text-xl text-white/80 mb-8">
              The Trust Problem in Today's Trading Ecosystem
            </p>

            <div className="space-y-4">
              {problems.map((problem, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.4 }}
                  className="flex items-start gap-4 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20"
                >
                  <div className={`${problem.color} mt-1`}>
                    <problem.icon className="w-5 h-5" />
                  </div>
                  <p className="text-white flex-1">{problem.text}</p>
                  <X className="w-5 h-5 text-red-400 flex-shrink-0" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-[#0F172A]/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              {/* Confused investor illustration */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 shadow-lg mb-4 border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full"></div>
                  <div>
                    <div className="h-3 w-24 bg-white/20 rounded mb-2"></div>
                    <div className="h-2 w-16 bg-white/10 rounded"></div>
                  </div>
                </div>
                
                {/* Edited trades visualization */}
                <div className="space-y-2">
                  <div className="relative bg-red-500/20 border border-red-400/30 rounded-lg p-3">
                    <div className="flex justify-between items-center opacity-50 line-through">
                      <span className="text-sm text-white">Loss: -12%</span>
                      <Edit className="w-4 h-4 text-red-400" />
                    </div>
                    <div className="absolute top-0 right-0 -mt-2 -mr-2">
                      <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                        Deleted
                      </div>
                    </div>
                  </div>
                  
                  <div className="relative bg-orange-500/20 border border-orange-400/30 rounded-lg p-3">
                    <div className="text-sm text-white line-through opacity-50">
                      Entry: ₹1,500 → ₹1,450
                    </div>
                    <div className="absolute top-0 right-0 -mt-2 -mr-2">
                      <div className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                        Edited
                      </div>
                    </div>
                  </div>

                  <div className="bg-emerald-500/20 border border-emerald-400/30 rounded-lg p-3">
                    <span className="text-sm text-emerald-400">Profit: +45%</span>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center gap-2 text-red-400 bg-red-500/20 px-4 py-2 rounded-lg border border-red-400/30">
                  <AlertTriangle className="w-5 h-5" />
                  <span className="text-sm">Misleading Performance</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}