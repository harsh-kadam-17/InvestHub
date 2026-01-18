import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, TrendingUp, Loader2, AlertCircle, CheckCircle2, Info } from "lucide-react";

interface Candlestick {
  x: number;
  open: number;
  high: number;
  low: number;
  close: number;
  width: number;
  bullish: boolean;
}

const LoginPage = () => {
  const [role, setRole] = useState<"investor" | "advisor">("investor");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const candlesRef = useRef<Candlestick[]>([]);
  const offsetRef = useRef(0);

  // Generate candlestick data
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Generate candles
      const candleWidth = 20; // Decreased from 40 to 20
      const spacing = 20;
      const totalWidth = candleWidth + spacing;
      const numCandles = Math.ceil(canvas.width / totalWidth) + 2;
      
      candlesRef.current = [];
      let lastClose = canvas.height / 2;
      
      for (let i = 0; i < numCandles; i++) {
        const volatility = 120; // Increased from 60 to 120 for much taller candles
        const verticalRange = 200; // Increased from 150 to 200
        const centerY = canvas.height / 2;
        
        const open = centerY + (Math.random() - 0.5) * verticalRange;
        const close = open + (Math.random() - 0.5) * volatility;
        const high = Math.max(open, close) + Math.random() * 70; // Increased from 40 to 70
        const low = Math.min(open, close) - Math.random() * 70; // Increased from 40 to 70
        
        candlesRef.current.push({
          x: i * totalWidth,
          open,
          high,
          low,
          close,
          width: candleWidth,
          bullish: close > open
        });
        
        lastClose = close;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation loop
    const animate = () => {
      if (!ctx || !canvas) return;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update offset for slow movement
      offsetRef.current -= 0.3;
      
      // Draw candlesticks
      candlesRef.current.forEach((candle, index) => {
        const x = candle.x + offsetRef.current;
        
        // If candle is off screen to the left, move it to the right
        if (x + candle.width < 0) {
          candle.x += candlesRef.current.length * (candle.width + 20);
          
          // Generate new candle data
          const lastCandle = candlesRef.current[(index - 1 + candlesRef.current.length) % candlesRef.current.length];
          const volatility = 120; // Increased to match initial generation
          const verticalRange = 200; // Increased to match initial generation
          const centerY = canvas.height / 2;
          
          const open = centerY + (Math.random() - 0.5) * verticalRange;
          const close = open + (Math.random() - 0.5) * volatility;
          const high = Math.max(open, close) + Math.random() * 70; // Increased to match initial generation
          const low = Math.min(open, close) - Math.random() * 70; // Increased to match initial generation
          
          candle.open = open;
          candle.close = close;
          candle.high = high;
          candle.low = low;
          candle.bullish = close > open;
        }
        
        const candleX = candle.x + offsetRef.current;
        
        // Add heartbeat-like wave movement (vertical oscillation)
        const waveOffset = Math.sin((candleX / 100) + (Date.now() / 1000)) * 30;
        
        const color = candle.bullish ? 'rgba(34, 197, 94, 0.4)' : 'rgba(239, 68, 68, 0.4)';
        const wickColor = candle.bullish ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)';
        
        // Draw wick with wave offset
        ctx.strokeStyle = wickColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(candleX + candle.width / 2, candle.high + waveOffset);
        ctx.lineTo(candleX + candle.width / 2, candle.low + waveOffset);
        ctx.stroke();
        
        // Draw body with wave offset
        ctx.fillStyle = color;
        const bodyTop = Math.min(candle.open, candle.close) + waveOffset;
        const bodyHeight = Math.abs(candle.close - candle.open);
        ctx.fillRect(candleX, bodyTop, candle.width, bodyHeight || 2);
        
        // Draw body border with wave offset
        ctx.strokeStyle = wickColor;
        ctx.lineWidth = 1;
        ctx.strokeRect(candleX, bodyTop, candle.width, bodyHeight || 2);
      });
      
      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Get stored credentials
      const storedUsername = localStorage.getItem('username');
      const storedPassword = localStorage.getItem('password');
      
      // Validate credentials
      if (username === storedUsername && password === storedPassword) {
        setSuccess(true);
        setIsLoading(false);
        // Store role for future use
        localStorage.setItem('userRole', role);
        
        // Keep it blank - don't navigate anywhere yet
        // Dashboard connections will be added later
      } else {
        setError("Invalid username or password. Please try again.");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Animated Candlestick Background */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 1 }}
      />
      
      {/* Overlay gradient for better readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950/40 via-slate-900/30 to-slate-950/40 pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        
        {/* Logo & Brand */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 shadow-lg">
              <TrendingUp size={24} className="text-white" strokeWidth={2.5} />
            </div>
            <h1 className="text-3xl font-bold text-blue-500">InvestHub</h1>
          </div>
          <p className="text-slate-400">Transparent Trading Advisory Platform</p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/70 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
          
          <h2 className="text-2xl font-bold text-white mb-6">Login to Your Account</h2>

          {/* Role Selector */}
          <div className="flex gap-2 p-1 bg-slate-950/50 rounded-xl mb-6 border border-slate-800">
            <button
              type="button"
              onClick={() => setRole("investor")}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                role === "investor" 
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/50" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Investor
            </button>
            <button
              type="button"
              onClick={() => setRole("advisor")}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all duration-200 ${
                role === "advisor" 
                  ? "bg-blue-500 text-white shadow-lg shadow-blue-500/50" 
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Advisor
            </button>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg flex items-center gap-2 text-green-400 text-sm animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 size={16} />
              <span>Login successful!</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2 text-red-400 text-sm animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            
            {/* Username Input */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 block">Username</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Enter your username"
                  className={`w-full pl-11 pr-4 py-3 bg-slate-950/50 border rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                    error ? "border-red-500/50 focus:ring-red-500" : "border-slate-700 focus:ring-blue-500"
                  }`}
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300 block">Password</label>
                <button
                  type="button"
                  className="text-xs text-blue-400 hover:text-blue-300 transition-colors focus:outline-none focus:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className={`w-full pl-11 pr-12 py-3 bg-slate-950/50 border rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:border-transparent transition-all ${
                    error ? "border-red-500/50 focus:ring-red-500" : "border-slate-700 focus:ring-blue-500"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors focus:outline-none"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember-me"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-700 bg-slate-950/50 text-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0 focus:ring-offset-slate-900 cursor-pointer"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 text-sm text-slate-300 cursor-pointer select-none"
              >
                Remember me
              </label>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading || success}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Logging you in...</span>
                </>
              ) : success ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>Success!</span>
                </>
              ) : (
                <span>Login</span>
              )}
            </button>
          </form>

          {/* Advisor Compliance Note */}
          {role === "advisor" && (
            <div className="mt-6 p-3 bg-blue-500/5 border border-blue-500/10 rounded-lg flex items-start gap-2.5">
              <Info size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-blue-300/80 leading-relaxed">
                Only SEBI-registered Investment Advisors can publish trades on this platform.
              </p>
            </div>
          )}

          {/* Create Account Link */}
          <p className="mt-6 text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <button
              onClick={() => navigate('/signup')}
              className="text-blue-400 hover:text-blue-300 font-semibold transition-colors focus:outline-none focus:underline"
            >
              Create Account
            </button>
          </p>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-slate-500">
          Protected by enterprise-grade encryption
        </p>
      </div>
    </div>
  );
};

export default LoginPage;