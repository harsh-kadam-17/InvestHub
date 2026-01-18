import { X, User, Mail, Phone, MapPin, Calendar, Edit2, Bookmark, Users, TrendingUp, Camera, Image as ImageIcon, Briefcase, Target, BarChart3, Shield, Award, DollarSign, Save } from 'lucide-react';
import { toast } from "sonner";

import { useState, useRef } from 'react';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedCount: number;
  subscriptionsCount: number;
  followedCount: number;
}

export function ProfileModal({ 
  isOpen, 
  onClose, 
  savedCount, 
  subscriptionsCount, 
  followedCount 
}: ProfileModalProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [bannerImage, setBannerImage] = useState<string | null>(null);
  const profilePictureInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  // Editable fields
  const [name, setName] = useState('John Investor');
  const [bio, setBio] = useState('Experienced investor with a focus on long-term growth strategies and value investing. Passionate about fintech innovations and emerging markets. Looking for advisors who specialize in equity trading and risk management.');
  const [portfolioValue, setPortfolioValue] = useState('₹25,00,000');
  const [investmentStyle, setInvestmentStyle] = useState('Growth Investing');
  const [riskTolerance, setRiskTolerance] = useState('Moderate');
  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [email, setEmail] = useState('john.investor@gmail.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [location, setLocation] = useState('Mumbai, Maharashtra, India');

  if (!isOpen) return null;

  const handleProfilePictureChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePicture(reader.result as string);
        toast.success('Profile picture selected!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerImage(reader.result as string);
        toast.success('Banner selected!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setIsEditMode(false);
    toast.success('Profile updated successfully!');
  };

  const handleEditToggle = () => {
    if (isEditMode) {
      // Cancel editing
      setIsEditMode(false);
      toast.info('Edit cancelled');
    } else {
      setIsEditMode(true);
      toast.info('Edit mode enabled');
    }
  };

  return (
    <>
      {/* Backdrop with blur */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100000]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-[100001] p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto relative">
          {/* Close Button - Absolute positioned in top right */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 w-10 h-10 bg-slate-800/90 hover:bg-slate-700 backdrop-blur-sm rounded-lg flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-slate-300" />
          </button>

          {/* Header */}
          <div className="relative">
            {/* Cover Image with Edit Button */}
            <div className="relative h-40 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 overflow-hidden rounded-t-2xl">
              {bannerImage && (
                <img 
                  src={bannerImage} 
                  alt="Banner" 
                  className="w-full h-full object-cover"
                />
              )}
              {isEditMode && (
                <>
                  <input
                    ref={bannerInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleBannerChange}
                    className="hidden"
                  />
                  <button
                    onClick={() => bannerInputRef.current?.click()}
                    className="absolute top-4 left-4 px-3 py-2 bg-slate-900/80 hover:bg-slate-900 backdrop-blur-sm text-white rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                  >
                    <ImageIcon className="w-4 h-4" />
                    Change Banner
                  </button>
                </>
              )}
            </div>
            
            {/* Profile Section - with solid background */}
            <div className="px-6 pb-6 bg-slate-900 relative">
              <div className="flex items-end gap-4 pt-4 mb-6">
                {/* Profile Picture with Edit Button - with negative margin */}
                <div className="relative flex-shrink-0 -mt-20">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl border-4 border-slate-900 flex items-center justify-center shadow-xl overflow-hidden">
                    {profilePicture ? (
                      <img 
                        src={profilePicture} 
                        alt="Profile" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-16 h-16 text-white" />
                    )}
                  </div>
                  {isEditMode && (
                    <>
                      <input
                        ref={profilePictureInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleProfilePictureChange}
                        className="hidden"
                      />
                      <button
                        onClick={() => profilePictureInputRef.current?.click()}
                        className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center justify-center shadow-lg transition-colors"
                      >
                        <Camera className="w-5 h-5 text-white" />
                      </button>
                    </>
                  )}
                </div>
                
                {/* Name and Title - stays below on solid background */}
                <div className="pb-2 flex-1">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="text-2xl font-bold text-white mb-2 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <h2 className="text-2xl font-bold text-white mb-2">{name}</h2>
                  )}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">
                      Premium Member
                    </span>
                    <span className="px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-xs font-medium flex items-center gap-1">
                      <Shield className="w-3 h-3" />
                      Verified
                    </span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="mb-6 p-4 bg-slate-800/30 border border-slate-700 rounded-xl">
                {isEditMode ? (
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                    className="w-full text-sm text-slate-300 leading-relaxed bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                ) : (
                  <p className="text-sm text-slate-300 leading-relaxed">{bio}</p>
                )}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3 sm:p-4 text-center">
                  <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Bookmark className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-white mb-1">{savedCount}</p>
                  <p className="text-xs sm:text-sm text-slate-400">Saved</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3 sm:p-4 text-center">
                  <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-white mb-1">{subscriptionsCount}</p>
                  <p className="text-xs sm:text-sm text-slate-400">Subscriptions</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3 sm:p-4 text-center">
                  <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-xl sm:text-2xl font-bold text-white mb-1">{followedCount}</p>
                  <p className="text-xs sm:text-sm text-slate-400">Following</p>
                </div>
              </div>

              {/* Investor Profile Details */}
              <div className="space-y-6">
                {/* Investment Profile */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-400" />
                    Investment Profile
                  </h3>
                  
                  <div className="grid sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <DollarSign className="w-5 h-5 text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Portfolio Value</p>
                        {isEditMode ? (
                          <input
                            type="text"
                            value={portfolioValue}
                            onChange={(e) => setPortfolioValue(e.target.value)}
                            className="text-sm text-white font-bold bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-sm text-white font-bold">{portfolioValue}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Investment Style</p>
                        {isEditMode ? (
                          <select
                            value={investmentStyle}
                            onChange={(e) => setInvestmentStyle(e.target.value)}
                            className="text-sm text-white font-medium bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option>Growth Investing</option>
                            <option>Value Investing</option>
                            <option>Income Investing</option>
                            <option>Momentum Investing</option>
                          </select>
                        ) : (
                          <p className="text-sm text-white font-medium">{investmentStyle}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Shield className="w-5 h-5 text-yellow-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Risk Tolerance</p>
                        {isEditMode ? (
                          <select
                            value={riskTolerance}
                            onChange={(e) => setRiskTolerance(e.target.value)}
                            className="text-sm text-white font-medium bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option>Low</option>
                            <option>Moderate</option>
                            <option>High</option>
                            <option>Very High</option>
                          </select>
                        ) : (
                          <p className="text-sm text-white font-medium">{riskTolerance}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Award className="w-5 h-5 text-purple-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Experience Level</p>
                        {isEditMode ? (
                          <select
                            value={experienceLevel}
                            onChange={(e) => setExperienceLevel(e.target.value)}
                            className="text-sm text-white font-medium bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option>Beginner</option>
                            <option>Intermediate</option>
                            <option>Advanced</option>
                            <option>Expert</option>
                          </select>
                        ) : (
                          <p className="text-sm text-white font-medium">{experienceLevel}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Investment Goals */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-400" />
                    Investment Goals
                  </h3>
                  <div className="p-4 bg-slate-800/30 border border-slate-700 rounded-lg">
                    {isEditMode ? (
                      <p className="text-xs text-slate-400 italic">Click tags to customize (feature coming soon)</p>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-sm">
                        Long-term Growth
                      </span>
                      <span className="px-3 py-1.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-lg text-sm">
                        Wealth Building
                      </span>
                      <span className="px-3 py-1.5 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-lg text-sm">
                        Retirement Planning
                      </span>
                      <span className="px-3 py-1.5 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 rounded-lg text-sm">
                        Passive Income
                      </span>
                    </div>
                  </div>
                </div>

                {/* Preferred Sectors */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Preferred Sectors</h3>
                  <div className="p-4 bg-slate-800/30 border border-slate-700 rounded-lg">
                    {isEditMode ? (
                      <p className="text-xs text-slate-400 italic mb-2">Click tags to customize (feature coming soon)</p>
                    ) : null}
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1.5 bg-slate-700 text-slate-200 rounded-lg text-sm">
                        Technology
                      </span>
                      <span className="px-3 py-1.5 bg-slate-700 text-slate-200 rounded-lg text-sm">
                        Finance
                      </span>
                      <span className="px-3 py-1.5 bg-slate-700 text-slate-200 rounded-lg text-sm">
                        Healthcare
                      </span>
                      <span className="px-3 py-1.5 bg-slate-700 text-slate-200 rounded-lg text-sm">
                        Real Estate
                      </span>
                      <span className="px-3 py-1.5 bg-slate-700 text-slate-200 rounded-lg text-sm">
                        Energy
                      </span>
                    </div>
                  </div>
                </div>

                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Personal Information</h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Email</p>
                        {isEditMode ? (
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="text-sm text-white font-medium bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-sm text-white font-medium">{email}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Phone</p>
                        {isEditMode ? (
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="text-sm text-white font-medium bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-sm text-white font-medium">{phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Location</p>
                        {isEditMode ? (
                          <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="text-sm text-white font-medium bg-slate-800 border border-slate-600 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                          />
                        ) : (
                          <p className="text-sm text-white font-medium">{location}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-slate-800/30 border border-slate-700 rounded-lg">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Calendar className="w-5 h-5 text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-slate-500 mb-0.5">Member Since</p>
                        <p className="text-sm text-white font-medium">January 15, 2024</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  {isEditMode ? (
                    <>
                      <button 
                        onClick={handleSave}
                        className="flex-1 px-4 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-600/30"
                      >
                        <Save className="w-4 h-4" />
                        Save Changes
                      </button>
                      <button 
                        onClick={handleEditToggle}
                        className="px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-medium transition-colors"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={handleEditToggle}
                      className="w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit Profile
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
