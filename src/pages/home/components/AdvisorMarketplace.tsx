import React from 'react';
import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { Shield, TrendingUp, Star, ChevronRight, SlidersHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AdvisorMarketplace() {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const advisors = [
    {
      name: 'Rajesh Kumar',
      image: 'https://images.unsplash.com/photo-1762341120638-b5b9358ef571?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      style: 'Intraday',
      accuracy: '82.3%',
      roi: '+34.2%',
      risk: 'Medium',
      trust: 4.9
    },
    {
      name: 'Priya Sharma',
      image: 'https://images.unsplash.com/photo-1504607798333-52a30db54a5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      style: 'Swing Trading',
      accuracy: '79.8%',
      roi: '+28.7%',
      risk: 'Low',
      trust: 4.8
    },
    {
      name: 'Amit Patel',
      image: 'https://images.unsplash.com/photo-1762522927402-f390672558d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      style: 'Options',
      accuracy: '77.5%',
      roi: '+26.4%',
      risk: 'High',
      trust: 4.7
    },
    {
      name: 'Sarah Johnson',
      image: 'https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400',
      style: 'Long Term',
      accuracy: '85.1%',
      roi: '+42.3%',
      risk: 'Low',
      trust: 4.9
    }
  ];

  return (
    <div id="advisors" ref={ref} className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-[#2B7FFF]/10 text-[#2B7FFF] rounded-full text-sm mb-6">
            Advisor Marketplace
          </div>
          <h2 className="text-4xl lg:text-5xl mb-6 text-white">
            Our Top <span className="text-[#2B7FFF]">Advisors</span>
          </h2>
          <p className="text-xl text-white/80">
            Compare performance metrics transparently and make informed decisions
          </p>
        </motion.div>

        {/* Advisor grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {advisors.map((advisor, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="bg-[#0F172A]/40 backdrop-blur-sm rounded-2xl border border-white/10 shadow-lg hover:shadow-xl hover:border-white/20 transition-all overflow-hidden"
            >
              {/* Profile section */}
              <div className="relative p-6 pb-4 bg-gradient-to-br from-[#2B7FFF]/20 to-[#1E40AF]/20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative">
                    <ImageWithFallback
                      src={advisor.image}
                      alt={advisor.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-[#10B981] rounded-full p-1">
                      <Shield className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg text-white mb-1 font-medium">{advisor.name}</h3>
                    <div className="flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-[#2B7FFF]" />
                      <span className="text-xs text-[#2B7FFF] font-medium">SEBI Verified</span>
                    </div>
                  </div>
                </div>
                
                <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm text-white border border-white/30">
                  {advisor.style}
                </div>
              </div>

              {/* Metrics section */}
              <div className="p-6 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/70">Accuracy</span>
                  <span className="text-[#10B981] font-medium">{advisor.accuracy}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/70">ROI</span>
                  <span className="text-[#2B7FFF] font-medium">{advisor.roi}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-white/70">Risk Level</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                    advisor.risk === 'Low' ? 'bg-[#10B981]/20 text-[#10B981]' :
                    advisor.risk === 'Medium' ? 'bg-[#F59E0B]/20 text-[#F59E0B]' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {advisor.risk}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-white/10">
                  <span className="text-sm text-white/70">Trust Score</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
                    <span className="text-white font-medium">{advisor.trust}</span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="px-6 pb-6">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-4 py-3 bg-[#2B7FFF] text-white rounded-lg hover:bg-[#2563EB] hover:shadow-lg hover:shadow-[#2B7FFF]/30 transition-all flex items-center justify-center gap-2 font-medium"
                >
                  View Profile
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}