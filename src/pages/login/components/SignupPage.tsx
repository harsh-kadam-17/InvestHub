import React, { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Eye, EyeOff, TrendingUp, Loader2, Briefcase, BarChart3, FileText, Upload, CheckCircle2, Shield } from "lucide-react";

const SignupPage = () => {
  const [role, setRole] = useState<"investor" | "advisor">("investor");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    // Investor fields
    experience: "beginner",
    markets: [] as string[],
    // Advisor fields
    sebiRegNumber: "",
    registeredName: "",
    advisorType: "individual",
    sebiCertificate: null as File | null,
    yearsExperience: "",
    tradedMarkets: [] as string[],
    bio: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [agreedToDisclaimer, setAgreedToDisclaimer] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const marketOptions = ["Stocks", "Crypto", "Forex", "Commodities", "Options"];

  const handleMarketToggle = (market: string) => {
    const field = role === "investor" ? "markets" : "tradedMarkets";
    const currentMarkets = formData[field];
    
    if (currentMarkets.includes(market)) {
      setFormData({
        ...formData,
        [field]: currentMarkets.filter((m) => m !== market),
      });
    } else {
      setFormData({
        ...formData,
        [field]: [...currentMarkets, market],
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setFormData({ ...formData, sebiCertificate: file });
    } else if (file) {
      alert("Please upload a PDF file only.");
      e.target.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    // Validate advisor SEBI fields
    if (role === "advisor") {
      // Check SEBI Registration Number is provided and valid
      if (!formData.sebiRegNumber) {
        alert("Please enter your SEBI Registration Number");
        return;
      }
      
      const sebiRegex = /^INA[0-9]{7,10}$/i;
      if (!sebiRegex.test(formData.sebiRegNumber)) {
        alert("Please enter a valid SEBI Registration Number (Format: INA0000XXXXX)");
        return;
      }
      
      // Check Registered Name is provided
      if (!formData.registeredName.trim()) {
        alert("Please enter your Registered Name");
        return;
      }
      
      // Check SEBI Certificate is uploaded
      if (!formData.sebiCertificate) {
        alert("Please upload your SEBI Registration Certificate");
        return;
      }
    }
    
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      
      // Store user credentials and role
      localStorage.setItem('userRole', role);
      localStorage.setItem('username', formData.username);
      localStorage.setItem('password', formData.password);
      
      // Keep it blank - don't navigate anywhere yet
      // Dashboard connections will be added later
      setShowSuccess(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center px-4 py-8">
      {/* Success Popup Modal */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 max-w-md mx-4 shadow-2xl animate-in zoom-in-95 slide-in-from-bottom-4">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500/50 mb-4">
                <CheckCircle2 size={32} className="text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Account Created Successfully!
              </h3>
              <p className="text-slate-400 mb-6">
                {role === "investor" 
                  ? "Welcome to RA Hub! Your investor account has been created."
                  : "Your advisor account is pending verification. We'll notify you once approved."}
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/50 transition-all duration-200"
              >
                Got it!
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-2xl">
        
        {/* Logo & Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 mb-4 shadow-lg shadow-blue-500/50">
            <TrendingUp size={32} className="text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">RA Hub</h1>
          <p className="text-slate-400">Start your trading journey today</p>
        </div>

        {/* Signup Card */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 shadow-2xl">
          
          <h2 className="text-2xl font-bold text-white mb-6">Create Account</h2>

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

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Common Fields */}
            <div className="grid md:grid-cols-2 gap-5">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 block">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    required
                    placeholder="John Doe"
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              {/* Username */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 block">Username</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                    placeholder="john_doe"
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 block">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    placeholder="Min. 8 characters"
                    className="w-full pl-11 pr-12 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 block">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    placeholder="Re-enter password"
                    className="w-full pl-11 pr-12 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Role-Specific Fields */}
            {role === "investor" ? (
              <div className="space-y-5 pt-4 border-t border-slate-800">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <BarChart3 size={16} />
                  Investor Profile
                </h3>

                {/* Investment Experience */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">Investment Experience</label>
                  <div className="grid grid-cols-3 gap-3">
                    {["beginner", "intermediate", "pro"].map((level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setFormData({ ...formData, experience: level })}
                        className={`py-2.5 px-4 rounded-lg font-medium text-sm transition-all ${
                          formData.experience === level
                            ? "bg-blue-500 text-white border border-blue-400"
                            : "bg-slate-950/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                        }`}
                      >
                        {level.charAt(0).toUpperCase() + level.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Preferred Markets */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">Preferred Markets</label>
                  <div className="flex flex-wrap gap-2">
                    {marketOptions.map((market) => (
                      <button
                        key={market}
                        type="button"
                        onClick={() => handleMarketToggle(market)}
                        className={`py-2 px-4 rounded-lg font-medium text-sm transition-all ${
                          formData.markets.includes(market)
                            ? "bg-blue-500 text-white border border-blue-400"
                            : "bg-slate-950/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                        }`}
                      >
                        {market}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5 pt-4 border-t border-slate-800">
                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <Shield size={16} />
                  SEBI Registration Details
                </h3>

                {/* SEBI Registration Number */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">
                    SEBI Registration Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.sebiRegNumber}
                    onChange={(e) => setFormData({ ...formData, sebiRegNumber: e.target.value.toUpperCase() })}
                    required
                    placeholder="INA0000XXXXX"
                    maxLength={15}
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all uppercase"
                  />
                  <p className="text-xs text-slate-500">Format: INA followed by 7-10 digits</p>
                </div>

                {/* Registered Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">
                    Registered Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.registeredName}
                    onChange={(e) => setFormData({ ...formData, registeredName: e.target.value })}
                    required
                    placeholder="Exactly as per SEBI records"
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-slate-500">Must match your SEBI registration certificate</p>
                </div>

                {/* Advisor Type */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">
                    Type <span className="text-red-400">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, advisorType: "individual" })}
                      className={`py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                        formData.advisorType === "individual"
                          ? "bg-blue-500 text-white border border-blue-400"
                          : "bg-slate-950/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                      }`}
                    >
                      Individual
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, advisorType: "firm" })}
                      className={`py-3 px-4 rounded-lg font-medium text-sm transition-all ${
                        formData.advisorType === "firm"
                          ? "bg-blue-500 text-white border border-blue-400"
                          : "bg-slate-950/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                      }`}
                    >
                      Firm
                    </button>
                  </div>
                </div>

                {/* Upload SEBI Certificate */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">
                    SEBI Registration Certificate <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="file"
                      id="sebi-certificate"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      required
                      className="hidden"
                    />
                    <label
                      htmlFor="sebi-certificate"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-950/50 border border-slate-700 border-dashed rounded-lg text-slate-400 hover:text-white hover:border-slate-600 transition-all cursor-pointer group"
                    >
                      {formData.sebiCertificate ? (
                        <>
                          <CheckCircle2 size={18} className="text-green-400" />
                          <span className="text-white font-medium">{formData.sebiCertificate.name}</span>
                        </>
                      ) : (
                        <>
                          <Upload size={18} className="group-hover:text-blue-400 transition-colors" />
                          <span>Upload PDF Certificate</span>
                        </>
                      )}
                    </label>
                  </div>
                  <p className="text-xs text-slate-500">PDF format only, max 5MB</p>
                </div>

                {/* Divider */}
                <div className="border-t border-slate-800 my-4"></div>

                <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <Briefcase size={16} />
                  Professional Profile
                </h3>

                {/* Years of Experience */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">Years of Trading Experience</label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    value={formData.yearsExperience}
                    onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                    required
                    placeholder="e.g., 5"
                    className="w-full px-4 py-3 bg-slate-950/50 border border-slate-700 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Markets Traded */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 block">Markets Traded</label>
                  <div className="flex flex-wrap gap-2">
                    {marketOptions.map((market) => (
                      <button
                        key={market}
                        type="button"
                        onClick={() => handleMarketToggle(market)}
                        className={`py-2 px-4 rounded-lg font-medium text-sm transition-all ${
                          formData.tradedMarkets.includes(market)
                            ? "bg-blue-500 text-white border border-blue-400"
                            : "bg-slate-950/50 text-slate-400 border border-slate-700 hover:border-slate-600"
                        }`}
                      >
                        {market}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Advisor Disclaimer */}
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agreedToDisclaimer}
                    onChange={(e) => setAgreedToDisclaimer(e.target.checked)}
                    required
                    className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-950/50 text-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                    I understand all trades are publicly verified and tracked
                  </span>
                </label>
              </div>
            )}

            {/* Terms & Privacy */}
            <label className="flex items-start gap-3 cursor-pointer group pt-2">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                required
                className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-950/50 text-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
              />
              <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                I agree to the{' '}
                <span className="text-blue-400 hover:underline">Terms of Service</span>
                {' '}and{' '}
                <span className="text-blue-400 hover:underline">Privacy Policy</span>
              </span>
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Create Account</span>
              )}
            </button>
          </form>

          {/* Login Link */}
          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/')}
              className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;