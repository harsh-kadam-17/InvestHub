import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, TrendingUp, ChevronRight } from 'lucide-react';

export function Hero() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    let offset = 0;
    const barWidth = 20;
    const gap = 8;
    const totalWidth = barWidth + gap;

    // Generate continuous candlestick data with smoother transitions
    let basePrice = 150;
    const priceData: Array<{ open: number; high: number; low: number; close: number }> = [];
    
    const generateBar = () => {
      const volatility = 0.015;
      const trend = 0.0005;
      const change = (Math.random() - 0.5) * basePrice * volatility + basePrice * trend;
      const open = basePrice;
      const close = basePrice + change;
      const high = Math.max(open, close) + Math.random() * basePrice * 0.008;
      const low = Math.min(open, close) - Math.random() * basePrice * 0.008;
      basePrice = close;
      
      // Keep price in reasonable range
      if (basePrice > 180) basePrice = 175;
      if (basePrice < 120) basePrice = 125;
      
      return { open, high, low, close };
    };

    // Set canvas size and regenerate bars
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.scale(dpr, dpr);
      
      // Regenerate bars when size changes
      priceData.length = 0;
      basePrice = 150;
      const barsNeeded = Math.ceil(window.innerWidth / totalWidth) * 3;
      for (let i = 0; i < barsNeeded; i++) {
        priceData.push(generateBar());
      }
    };
    
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const animate = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      ctx.clearRect(0, 0, width, height);

      // Smooth scrolling
      offset -= 0.5;
      
      // Seamlessly add new bars before they're needed
      while (Math.abs(offset) >= totalWidth) {
        offset += totalWidth;
        priceData.shift();
        priceData.push(generateBar());
      }

      // Calculate price range for scaling with more screen coverage
      const allPrices = priceData.flatMap(d => [d.high, d.low]);
      const minPrice = Math.min(...allPrices);
      const maxPrice = Math.max(...allPrices);
      const priceRange = maxPrice - minPrice;
      const padding = height * 0.05;
      const chartHeight = height - padding * 2;
      const heightScale = chartHeight / priceRange;

      // Draw candlesticks
      priceData.forEach((bar, i) => {
        const x = offset + i * totalWidth;
        
        if (x + barWidth < -totalWidth || x > width + totalWidth) return;

        const isGreen = bar.close >= bar.open;
        
        // Scale prices to canvas (centered vertically)
        const highY = height / 2 - (bar.high - minPrice) * heightScale + priceRange * heightScale / 2;
        const lowY = height / 2 - (bar.low - minPrice) * heightScale + priceRange * heightScale / 2;
        const openY = height / 2 - (bar.open - minPrice) * heightScale + priceRange * heightScale / 2;
        const closeY = height / 2 - (bar.close - minPrice) * heightScale + priceRange * heightScale / 2;

        // Draw wick (thin line) - darker colors
        ctx.strokeStyle = isGreen ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.4)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x + barWidth / 2, highY);
        ctx.lineTo(x + barWidth / 2, lowY);
        ctx.stroke();

        // Draw body (thicker rectangle) - darker colors
        const bodyTop = Math.min(openY, closeY);
        const bodyHeight = Math.abs(closeY - openY);
        ctx.fillStyle = isGreen ? 'rgba(16, 185, 129, 0.35)' : 'rgba(239, 68, 68, 0.35)';
        ctx.fillRect(x, bodyTop, barWidth, Math.max(bodyHeight, 3));
        
        // Add border to candlesticks for more visibility
        ctx.strokeStyle = isGreen ? 'rgba(16, 185, 129, 0.5)' : 'rgba(239, 68, 68, 0.5)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x, bodyTop, barWidth, Math.max(bodyHeight, 3));
      });

      // Draw smooth curve line over candlesticks
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.45)';
      ctx.lineWidth = 4;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      priceData.forEach((bar, i) => {
        const x = offset + i * totalWidth + barWidth / 2;
        const price = (bar.open + bar.close) / 2;
        const y = height / 2 - (price - minPrice) * heightScale + priceRange * heightScale / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          // Use quadratic curves for smoothness
          const prevBar = priceData[i - 1];
          const prevX = offset + (i - 1) * totalWidth + barWidth / 2;
          const prevPrice = (prevBar.open + prevBar.close) / 2;
          const prevY = height / 2 - (prevPrice - minPrice) * heightScale + priceRange * heightScale / 2;
          
          const cpX = (prevX + x) / 2;
          const cpY = (prevY + y) / 2;
          ctx.quadraticCurveTo(cpX, cpY, x, y);
        }
      });

      ctx.stroke();

      // Draw data points on the curve (every 15 bars for larger dots)
      priceData.forEach((bar, i) => {
        if (i % 15 !== 0) return;
        
        const x = offset + i * totalWidth + barWidth / 2;
        const price = (bar.open + bar.close) / 2;
        const y = height / 2 - (price - minPrice) * heightScale + priceRange * heightScale / 2;

        // Outer circle
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.5)';
        ctx.lineWidth = 3;
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.stroke();

        // Inner dot
        ctx.fillStyle = 'rgba(245, 158, 11, 0.65)';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div id="hero" className="relative overflow-hidden bg-[#0F172A] min-h-screen flex items-center">
      {/* Animated trading graph background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20 z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-7xl mb-6 text-white leading-tight">
              The First Truly <span className="text-[#F59E0B]">Transparent</span> Trading Advisor Platform
            </h1>
            
            <p className="text-xl lg:text-2xl text-blue-100 mb-8 leading-relaxed">
              Only SEBI-registered advisors.<br />
              Every trade locked. No edits. No manipulation.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mb-12">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#2B7FFF] text-white rounded-lg hover:shadow-lg transition-shadow flex items-center gap-2 text-lg"
              >
                Explore Verified Advisors
                <ChevronRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-4 bg-[#F59E0B] text-white rounded-lg hover:bg-[#F97316] hover:shadow-lg transition-all flex items-center gap-2 text-lg"
              >
                Become an Advisor
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Trust strip */}
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2 text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Shield className="w-5 h-5 text-[#F59E0B]" />
                <span className="text-sm">SEBI-Registered Advisors Only</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <Lock className="w-5 h-5 text-[#2B7FFF]" />
                <span className="text-sm">Immutable Trade History</span>
              </div>
              <div className="flex items-center gap-2 text-white/90 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg">
                <TrendingUp className="w-5 h-5 text-[#10B981]" />
                <span className="text-sm">Real Performance Metrics</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}