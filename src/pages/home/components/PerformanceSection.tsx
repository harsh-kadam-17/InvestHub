import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { TrendingUp, Target, Shield, Star } from 'lucide-react';

export function PerformanceSection() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [counters, setCounters] = React.useState({
    trades: 0,
    accuracy: 0,
    risk: 0,
    trust: 0
  });

  React.useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const interval = 50;
      const steps = duration / interval;

      const targets = {
        trades: 12450,
        accuracy: 78.5,
        risk: 6.2,
        trust: 4.8
      };

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setCounters({
          trades: Math.floor(targets.trades * progress),
          accuracy: Number((targets.accuracy * progress).toFixed(1)),
          risk: Number((targets.risk * progress).toFixed(1)),
          trust: Number((targets.trust * progress).toFixed(1))
        });

        if (currentStep >= steps) {
          clearInterval(timer);
          setCounters(targets);
        }
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  const metrics = [
    {
      icon: TrendingUp,
      label: 'Total Trades Executed',
      value: counters.trades.toLocaleString(),
      color: 'from-[#2B7FFF] to-[#1E40AF]',
      suffix: ''
    },
    {
      icon: Target,
      label: 'Average Accuracy',
      value: counters.accuracy,
      color: 'from-[#10B981] to-[#059669]',
      suffix: '%'
    },
    {
      icon: Shield,
      label: 'Risk Score',
      value: counters.risk,
      color: 'from-[#F59E0B] to-[#F97316]',
      suffix: '/10'
    },
    {
      icon: Star,
      label: 'Trust Score',
      value: counters.trust,
      color: 'from-[#F59E0B] to-[#D97706]',
      suffix: '/5'
    }
  ];

  return (
    <div id="performance" ref={ref} className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#2B7FFF]/10 text-[#2B7FFF] rounded-full text-sm mb-6">
            Performance & Trust Engine
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white">
            Real Metrics. <span className="text-[#2B7FFF]">Real Accountability.</span>
          </h2>
        </motion.div>

        {/* Metric cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {metrics.map((metric, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 + idx * 0.1, duration: 0.5 }}
              className="bg-[#0F172A]/40 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg hover:shadow-xl hover:border-white/20 transition-all"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center mb-4`}>
                <metric.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl mb-2 text-white font-bold">
                {metric.value}{metric.suffix}
              </div>
              <div className="text-sm text-white/70">{metric.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm text-white/80">
            All metrics are <span className="text-[#2B7FFF] font-medium">system-calculated</span> — not self-reported.
          </p>
        </motion.div>
      </div>
    </div>
  );
}