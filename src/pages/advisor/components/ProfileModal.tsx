import { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  X, 
  CheckCircle2, 
  Bookmark, 
  TrendingUp, 
  Users, 
  DollarSign, 
  Briefcase, 
  Shield, 
  Award,
  Target,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit2,
  Save
} from 'lucide-react';

interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProfileModal({ open, onOpenChange }: ProfileModalProps) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: 'Rajesh Kumar',
    bio: 'Experienced advisor with a focus on long-term growth strategies and value investing. Passionate about fintech innovations and emerging markets. Specializing in equity trading and risk management.',
    portfolioValue: '₹25,00,000',
    investmentStyle: 'Growth Investing',
    riskTolerance: 'Moderate',
    experienceLevel: 'Intermediate',
    investmentGoals: ['Long-term Growth', 'Wealth Building', 'Retirement Planning', 'Passive Income'],
    preferredSectors: ['Technology', 'Finance', 'Healthcare', 'Real Estate', 'Energy'],
    email: 'rajesh.kumar@gmail.com',
    phone: '+91 98765 43210',
    location: 'Mumbai, Maharashtra, India',
    memberSince: 'January 15, 2024'
  });

  const handleSave = () => {
    // Save logic would go here (API call, etc.)
    setIsEditMode(false);
  };

  const handleCancel = () => {
    setIsEditMode(false);
    // Reset form data if needed
  };

  const toggleGoal = (goal: string) => {
    if (!isEditMode) return;
    setFormData(prev => ({
      ...prev,
      investmentGoals: prev.investmentGoals.includes(goal)
        ? prev.investmentGoals.filter(g => g !== goal)
        : [...prev.investmentGoals, goal]
    }));
  };

  const toggleSector = (sector: string) => {
    if (!isEditMode) return;
    setFormData(prev => ({
      ...prev,
      preferredSectors: prev.preferredSectors.includes(sector)
        ? prev.preferredSectors.filter(s => s !== sector)
        : [...prev.preferredSectors, sector]
    }));
  };

  const allGoals = ['Long-term Growth', 'Wealth Building', 'Retirement Planning', 'Passive Income', 'Capital Preservation', 'Tax Efficiency'];
  const allSectors = ['Technology', 'Finance', 'Healthcare', 'Real Estate', 'Energy', 'Consumer Goods', 'Manufacturing', 'Telecommunications'];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0 bg-[#0F172A] border-[#1E293B]" aria-describedby={undefined}>
        <DialogTitle className="sr-only">User Profile</DialogTitle>
        <DialogDescription className="sr-only">
          View and edit your profile information, investment preferences, and personal details
        </DialogDescription>
        
        {/* Gradient Header */}
        <div className="relative bg-gradient-to-br from-[#3B82F6] via-[#8B5CF6] to-[#A855F7] h-48 rounded-t-lg">
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-4 right-4 p-2 rounded-lg bg-black/30 hover:bg-black/50 transition-colors"
          >
            <X className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Profile Content */}
        <div className="px-8 pb-8 -mt-20">
          {/* Avatar and Basic Info */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start space-x-4">
              <Avatar className="h-32 w-32 border-4 border-[#0F172A] bg-gradient-to-br from-[#818CF8] to-[#A78BFA]">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rajesh" />
                <AvatarFallback className="text-4xl text-white">RK</AvatarFallback>
              </Avatar>
              <div className="mt-16">
                {isEditMode ? (
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="text-3xl font-bold mb-2 bg-[#1E293B] border-[#334155] text-white"
                  />
                ) : (
                  <h2 className="text-3xl font-bold text-white mb-2">{formData.name}</h2>
                )}
                <div className="flex items-center space-x-2">
                  <Badge className="bg-[#3B82F6] hover:bg-[#3B82F6]">Premium Member</Badge>
                  <Badge className="bg-green-600 hover:bg-green-600">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Verified
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-6 p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
            {isEditMode ? (
              <Textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="min-h-[100px] bg-[#1E293B] border-[#334155] text-white"
              />
            ) : (
              <p className="text-gray-300 leading-relaxed">{formData.bio}</p>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-6 rounded-lg border border-[#1E293B] bg-[#0A1225] text-center">
              <div className="w-12 h-12 rounded-lg bg-[#3B82F6] flex items-center justify-center mx-auto mb-3">
                <Bookmark className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">0</div>
              <div className="text-sm text-gray-400">Saved</div>
            </div>
            <div className="p-6 rounded-lg border border-[#1E293B] bg-[#0A1225] text-center">
              <div className="w-12 h-12 rounded-lg bg-green-600 flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">0</div>
              <div className="text-sm text-gray-400">Subscriptions</div>
            </div>
            <div className="p-6 rounded-lg border border-[#1E293B] bg-[#0A1225] text-center">
              <div className="w-12 h-12 rounded-lg bg-purple-600 flex items-center justify-center mx-auto mb-3">
                <Users className="h-6 w-6 text-white" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">0</div>
              <div className="text-sm text-gray-400">Following</div>
            </div>
          </div>

          {/* Investment Profile */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Briefcase className="h-5 w-5 text-[#3B82F6]" />
              <h3 className="text-xl font-bold text-white">Investment Profile</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-green-600/20 flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-green-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Portfolio Value</div>
                    {isEditMode ? (
                      <Input
                        value={formData.portfolioValue}
                        onChange={(e) => setFormData({ ...formData, portfolioValue: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-bold text-white">{formData.portfolioValue}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/20 flex items-center justify-center">
                    <Briefcase className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Investment Style</div>
                    {isEditMode ? (
                      <Input
                        value={formData.investmentStyle}
                        onChange={(e) => setFormData({ ...formData, investmentStyle: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-bold text-white">{formData.investmentStyle}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-yellow-600/20 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-yellow-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Risk Tolerance</div>
                    {isEditMode ? (
                      <Input
                        value={formData.riskTolerance}
                        onChange={(e) => setFormData({ ...formData, riskTolerance: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-bold text-white">{formData.riskTolerance}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center">
                    <Award className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 mb-1">Experience Level</div>
                    {isEditMode ? (
                      <Input
                        value={formData.experienceLevel}
                        onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-bold text-white">{formData.experienceLevel}</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Investment Goals */}
          <div className="mb-8">
            <div className="flex items-center space-x-2 mb-4">
              <Target className="h-5 w-5 text-[#3B82F6]" />
              <h3 className="text-xl font-bold text-white">Investment Goals</h3>
            </div>
            <div className="p-6 rounded-lg border border-[#1E293B] bg-[#0A1225]">
              <div className="flex flex-wrap gap-3">
                {allGoals.map((goal) => (
                  <Badge
                    key={goal}
                    onClick={() => toggleGoal(goal)}
                    className={`cursor-pointer text-sm px-4 py-2 ${
                      formData.investmentGoals.includes(goal)
                        ? goal === 'Long-term Growth'
                          ? 'bg-[#3B82F6] hover:bg-[#3B82F6]/80'
                          : goal === 'Wealth Building'
                          ? 'bg-green-600 hover:bg-green-600/80'
                          : goal === 'Retirement Planning'
                          ? 'bg-purple-600 hover:bg-purple-600/80'
                          : goal === 'Passive Income'
                          ? 'bg-yellow-600 hover:bg-yellow-600/80'
                          : 'bg-gray-600 hover:bg-gray-600/80'
                        : 'bg-[#1E293B] hover:bg-[#1E293B]/80 border border-[#334155]'
                    }`}
                  >
                    {goal}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Preferred Sectors */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Preferred Sectors</h3>
            <div className="p-6 rounded-lg border border-[#1E293B] bg-[#0A1225]">
              <div className="flex flex-wrap gap-3">
                {allSectors.map((sector) => (
                  <Badge
                    key={sector}
                    onClick={() => toggleSector(sector)}
                    className={`cursor-pointer text-sm px-4 py-2 ${
                      formData.preferredSectors.includes(sector)
                        ? 'bg-[#334155] hover:bg-[#334155]/80'
                        : 'bg-[#1E293B] hover:bg-[#1E293B]/80 border border-[#334155]'
                    }`}
                  >
                    {sector}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center">
                    <Mail className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400 mb-1">Email</div>
                    {isEditMode ? (
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-medium text-white">{formData.email}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400 mb-1">Phone</div>
                    {isEditMode ? (
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-medium text-white">{formData.phone}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400 mb-1">Location</div>
                    {isEditMode ? (
                      <Input
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="h-8 bg-[#1E293B] border-[#334155] text-white"
                      />
                    ) : (
                      <div className="font-medium text-white">{formData.location}</div>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0A1225]">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1E293B] flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-gray-400 mb-1">Member Since</div>
                    <div className="font-medium text-white">{formData.memberSince}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {isEditMode ? (
            <div className="flex gap-3">
              <Button
                onClick={handleSave}
                className="flex-1 bg-[#3B82F6] hover:bg-[#3B82F6]/90 text-white py-6 text-lg"
              >
                <Save className="h-5 w-5 mr-2" />
                Save Changes
              </Button>
              <Button
                onClick={handleCancel}
                variant="outline"
                className="flex-1 border-[#334155] hover:bg-[#1E293B] text-white py-6 text-lg"
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button
              onClick={() => setIsEditMode(true)}
              className="w-full bg-[#3B82F6] hover:bg-[#3B82F6]/90 text-white py-6 text-lg"
            >
              <Edit2 className="h-5 w-5 mr-2" />
              Edit Profile
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}