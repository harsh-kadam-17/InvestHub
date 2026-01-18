import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Shield, Lock, Database, BarChart3, ArrowRight } from 'lucide-react';

export function SolutionSection() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Shield,
      title: 'SEBI-Verified Advisors Only',
      description: 'Every advisor is verified and registered with SEBI before activation',
      color: 'from-[#2B7FFF] to-[#1E40AF]',
      bgColor: 'bg-[#2B7FFF]/10',
      textColor: 'text-[#2B7FFF]'
    },
    {
      icon: Lock,
      title: 'System-Locked Entry Prices',
      description: 'Entry prices auto-fixed at market price—no manual inputs',
      color: 'from-[#1E3A8A] to-[#1E40AF]',
      bgColor: 'bg-[#1E3A8A]/10',
      textColor: 'text-[#1E3A8A]'
    },
    {
      icon: Database,
      title: 'No Editing or Deleting Trades',
      description: 'Immutable ledger ensures complete transparency',
      color: 'from-[#1E40AF] to-[#2B7FFF]',
      bgColor: 'bg-[#1E40AF]/10',
      textColor: 'text-[#2B7FFF]'
    },
    {
      icon: BarChart3,
      title: 'Auto-Calculated Performance',
      description: 'System-driven P&L, accuracy, and trust scores',
      color: 'from-[#10B981] to-[#059669]',
      bgColor: 'bg-[#10B981]/10',
      textColor: 'text-[#10B981]'
    }
  ];

  return (
    <div id="solution" ref={ref} className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#10B981]/10 text-[#10B981] rounded-full text-sm mb-6">
            The Solution
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white">
            A System-Driven Solution Built on <span className="text-[#2B7FFF]">Transparency</span>
          </h2>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-[#0F172A]/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg hover:shadow-xl hover:border-white/20 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg mb-2 text-white">{feature.title}</h3>
              <p className="text-sm text-white/70 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Flow diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-[#0F172A]/40 backdrop-blur-sm rounded-2xl p-8 border border-white/10 shadow-lg"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-3 px-6 py-4 bg-[#2B7FFF]/20 rounded-xl border border-[#2B7FFF]/30">
              <Shield className="w-6 h-6 text-[#2B7FFF]" />
              <span className="text-white">Advisor</span>
            </div>
            
            <ArrowRight className="w-6 h-6 text-white/40" />
            
            <div className="flex items-center gap-3 px-6 py-4 bg-[#1E40AF]/20 rounded-xl border border-[#1E40AF]/30">
              <Lock className="w-6 h-6 text-[#1E40AF]" />
              <span className="text-white">System Lock</span>
            </div>
            
            <ArrowRight className="w-6 h-6 text-white/40" />
            
            <div className="flex items-center gap-3 px-6 py-4 bg-[#2B7FFF]/20 rounded-xl border border-[#2B7FFF]/30">
              <BarChart3 className="w-6 h-6 text-[#2B7FFF]" />
              <span className="text-white">Performance Engine</span>
            </div>
            
            <ArrowRight className="w-6 h-6 text-white/40" />
            
            <div className="flex items-center gap-3 px-6 py-4 bg-[#10B981]/20 rounded-xl border border-[#10B981]/30">
              <BarChart3 className="w-6 h-6 text-[#10B981]" />
              <span className="text-white">Investor</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}