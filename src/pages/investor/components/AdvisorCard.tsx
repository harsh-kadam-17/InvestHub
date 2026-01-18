import { Star, TrendingUp, Users, ShieldCheck, Check, Bookmark, UserPlus, UserCheck, BookmarkCheck } from 'lucide-react';
import type { Advisor } from '../types';
import { TrustScoreTooltip } from './TrustScoreTooltip';

interface AdvisorCardProps {
  advisor: Advisor;
  isSelected: boolean;
  isSaved: boolean;
  isFollowed: boolean;
  isSubscribed?: boolean;
  onToggleCompare: (id: string) => void;
  onViewProfile: (id: string) => void;
  onToggleSave: () => void;
  onToggleFollow: () => void;
  onContact: () => void;
  onSubscribe?: () => void;
}

const imageMap: { [key: string]: string } = {
  'professional businessman': 'https://images.unsplash.com/photo-1601489865452-407a1b801dde?w=400',
  'professional businesswoman': 'https://images.unsplash.com/photo-1496180470114-6ef490f3ff22?w=400',
  'professional trader': 'https://images.unsplash.com/photo-1764389119308-4f3da576b9d2?w=400',
  'professional analyst': 'https://images.unsplash.com/photo-1716878906849-17ed9e9e6186?w=400',
  'professional investor': 'https://images.unsplash.com/photo-1484981138541-3d074aa97716?w=400',
  'professional forex trader': 'https://images.unsplash.com/photo-1660895897206-54f92c632506?w=400',
  'professional wealth advisor': 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
  'professional tech analyst': 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400',
  'business professional portrait': 'https://images.unsplash.com/photo-1581065178047-8ee15951ede6?w=400',
  'corporate executive': 'https://images.unsplash.com/photo-1758520144420-3e5b22e9b9a4?w=400',
  'professional woman': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  'finance professional': 'https://images.unsplash.com/photo-1746221331496-a87689fc8eb9?w=400',
  'business consultant': 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
  'professional advisor': 'https://images.unsplash.com/photo-1606471029913-9dbf1df2bd8b?w=400',
  'business person': 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  'professional headshot': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400'
};

export function AdvisorCard({ advisor, isSelected, isSaved, isFollowed, isSubscribed, onToggleCompare, onViewProfile, onToggleSave, onToggleFollow, onContact, onSubscribe }: AdvisorCardProps) {
  return (
    <div 
      onClick={() => onViewProfile(advisor.id)}
      className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 group cursor-pointer"
    >
      {/* Header with Image */}
      <div className="relative">
        <div className="h-48 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
          <img
            src={imageMap[advisor.image]}
            alt={advisor.name}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
        </div>
        
        {/* Ranking Badge */}
        <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1.5 rounded-lg shadow-lg backdrop-blur-sm flex items-center gap-1.5">
          <Star className="w-4 h-4 fill-current" />
          <span className="font-semibold text-sm">#{advisor.ranking}</span>
        </div>

        {/* Compare and Bookmark Buttons - Stacked on Right */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {/* Compare Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(advisor.id);
            }}
            className={`w-10 h-10 rounded-lg shadow-lg backdrop-blur-sm transition-all flex items-center justify-center ${
              isSelected 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-blue-600 hover:text-white'
            }`}
            title="Compare"
          >
            {isSelected ? (
              <Check className="w-5 h-5" />
            ) : (
              <div className="w-5 h-5 border-2 border-current rounded" />
            )}
          </button>

          {/* Bookmark Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave();
            }}
            className={`w-10 h-10 rounded-lg shadow-lg backdrop-blur-sm transition-all flex items-center justify-center ${
              isSaved 
                ? 'bg-yellow-500/90 text-white' 
                : 'bg-slate-900/90 text-slate-300 hover:bg-yellow-500/90 hover:text-white'
            }`}
            title={isSaved ? "Saved" : "Save"}
          >
            {isSaved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Name and Category */}
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
            {advisor.name}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center px-2.5 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-lg text-xs font-medium">
              {advisor.category}
            </span>
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
              advisor.riskLevel === 'Low' ? 'bg-green-500/10 border border-green-500/20 text-green-400' :
              advisor.riskLevel === 'Medium' ? 'bg-yellow-500/10 border border-yellow-500/20 text-yellow-400' :
              'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${
                advisor.riskLevel === 'Low' ? 'bg-green-500' :
                advisor.riskLevel === 'Medium' ? 'bg-yellow-500' :
                'bg-red-500'
              }`} />
              {advisor.riskLevel} Risk
            </span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">
          {advisor.bio}
        </p>

        {/* Trust Score - if available */}
        {advisor.trustScore && (
          <div className="mb-4">
            <TrustScoreTooltip 
              score={advisor.trustScore} 
              breakdown={advisor.trustScoreBreakdown} 
            />
          </div>
        )}

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-xl p-3">
            <div className="flex items-center gap-1 mb-1">
              <TrendingUp className="w-3.5 h-3.5 text-green-400" />
              <span className="text-xs text-green-400 font-medium">ROI</span>
            </div>
            <div className="text-lg font-bold text-green-400">
              +{advisor.roi}%
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3">
            <div className="text-xs text-slate-500 font-medium mb-1">Win Rate</div>
            <div className="text-lg font-bold text-white">
              {advisor.winRate}%
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-3">
            <div className="flex items-center gap-1 mb-1">
              <Users className="w-3.5 h-3.5 text-slate-500" />
            </div>
            <div className="text-lg font-bold text-white">
              {advisor.followers > 999 ? `${(advisor.followers / 1000).toFixed(1)}k` : advisor.followers}
            </div>
          </div>
        </div>

        {/* Rating & Experience */}
        <div className="flex items-center gap-2 mb-5 pb-5 border-b border-slate-800">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(advisor.rating)
                    ? 'text-yellow-500 fill-current'
                    : 'text-slate-700'
                }`}
              />
            ))}
          </div>
          <span className="font-semibold text-white text-sm">{advisor.rating}</span>
          <span className="text-slate-500 text-sm">• {advisor.experience}y exp</span>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {/* Primary Action - Subscribe or View Profile */}
          {onSubscribe ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSubscribe();
              }}
              className={`w-full px-4 py-2.5 rounded-xl font-medium transition-all text-sm shadow-lg ${
                isSubscribed
                  ? 'bg-green-500/20 border-2 border-green-500/50 text-green-400'
                  : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-blue-600/30'
              }`}
            >
              {isSubscribed ? '✓ Subscribed' : `Subscribe • ₹${advisor.subscriptionFee || 0}/mo`}
            </button>
          ) : null}
          
          {/* Secondary Actions Row */}
          <div className="flex gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewProfile(advisor.id);
              }}
              className="flex-1 px-4 py-2.5 bg-slate-800 border border-slate-700 hover:border-blue-500 text-white rounded-xl text-sm font-medium transition-colors"
            >
              View Profile
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFollow();
              }}
              className={`px-4 py-2.5 rounded-xl font-medium transition-all flex items-center gap-2 text-sm ${
                isFollowed
                  ? 'bg-green-500/10 border-2 border-green-500/50 text-green-400'
                  : 'bg-slate-800 border-2 border-slate-700 hover:border-blue-500 text-slate-300 hover:text-white'
              }`}
            >
              {isFollowed ? (
                <UserCheck className="w-4 h-4" />
              ) : (
                <UserPlus className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}