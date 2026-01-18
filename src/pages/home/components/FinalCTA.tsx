import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Shield, TrendingUp, ChevronRight } from 'lucide-react';

export function FinalCTA() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="py-24 bg-[#0F172A] relative overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm mb-8">
            <Shield className="w-4 h-4" />
            <span>Trusted by 10,000+ Traders</span>
          </div>

          <h2 className="text-5xl lg:text-6xl mb-6 text-white leading-tight">
            End Manipulation.<br />
            Start Transparent Trading.
          </h2>

          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
            A new standard for advisor accountability and investor trust.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-[#2B7FFF] text-white rounded-lg shadow-xl hover:shadow-2xl transition-shadow flex items-center gap-2 font-medium"
            >
              <TrendingUp className="w-5 h-5" />
              Join as Advisor
              <ChevronRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-lg border-2 border-white/30 hover:bg-white/20 transition-colors flex items-center gap-2 font-medium"
            >
              Start Investing Transparently
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-white/90 text-sm">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Shield className="w-4 h-4" />
              <span>SEBI Registered</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Shield className="w-4 h-4" />
              <span>100% Transparent</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Shield className="w-4 h-4" />
              <span>No Hidden Fees</span>
            </div>
          </div>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
        ></motion.div>

        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
        ></motion.div>
      </div>
    </div>
  );
}