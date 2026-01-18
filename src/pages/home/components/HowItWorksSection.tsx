import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Shield, Send, Lock, Calculator, MousePointer } from 'lucide-react';

export function HowItWorksSection() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      icon: Shield,
      title: 'Advisor Verification',
      description: 'SEBI verification before activation',
      color: 'from-[#2B7FFF] to-[#1E40AF]',
      number: '01'
    },
    {
      icon: Send,
      title: 'Trade Published',
      description: 'Buy/Sell + SL + Target',
      color: 'from-[#1E40AF] to-[#1E3A8A]',
      number: '02'
    },
    {
      icon: Lock,
      title: 'Entry Auto-Fixed',
      description: 'Entry auto-fixed by system',
      color: 'from-[#1E3A8A] to-[#2B7FFF]',
      number: '03'
    },
    {
      icon: Lock,
      title: 'Trade Locked Forever',
      description: 'Immutable record',
      color: 'from-[#F59E0B] to-[#F97316]',
      number: '04'
    },
    {
      icon: Calculator,
      title: 'Performance Calculated',
      description: 'Accuracy, ROI, Trust Score',
      color: 'from-[#10B981] to-[#059669]',
      number: '05'
    },
    {
      icon: MousePointer,
      title: 'Investor Executes',
      description: 'One-click "Trade Now"',
      color: 'from-[#2B7FFF] to-[#10B981]',
      number: '06'
    }
  ];

  return (
    <div id="how-it-works" ref={ref} className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#2B7FFF]/10 text-[#2B7FFF] rounded-full text-sm mb-6">
            How It Works
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white">
            Transparent Trading in <span className="text-[#2B7FFF]">6 Steps</span>
          </h2>
        </motion.div>

        {/* Steps flow */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
              className="relative"
            >
              <div className="bg-[#0F172A]/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:shadow-lg hover:border-white/20 transition-all">
                {/* Step number */}
                <div className="absolute -top-3 -left-3">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-lg`}>
                    <span className="text-white text-sm font-bold">{step.number}</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="mt-6 mb-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                    <step.icon className="w-7 h-7 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl mb-2 text-white">{step.title}</h3>
                <p className="text-sm text-white/70">{step.description}</p>

                {/* Connector line (except last in row) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 -right-4 w-8 h-0.5 bg-gradient-to-r from-white/20 to-transparent"></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-[#2B7FFF]/20 px-6 py-3 rounded-full border border-[#2B7FFF]/30">
            <Lock className="w-5 h-5 text-[#2B7FFF]" />
            <span className="text-sm text-white">Every step is automated and transparent—no room for manipulation</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}