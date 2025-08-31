import React from 'react';
import { Badge } from './ui/badge';
import { 
  Trophy,
  Star,
  Heart,
  Sparkles,
  Crown,
  Gift,
  Users,
  Target,
  Zap,
  Award,
  Flame,
  HandHeart
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const AchievementBadges = ({ badges = [], size = 'md', showCount = true }) => {
  const { isDarkMode } = useTheme();

  const badgeDefinitions = {
    // Contributor Badges
    'first_contribution': {
      name: 'First Contribution',
      icon: Heart,
      color: 'from-pink-500 to-rose-600',
      description: 'Made your first contribution to a dream'
    },
    'generous_giver': {
      name: 'Generous Giver',
      icon: Gift,
      color: 'from-green-500 to-emerald-600',
      description: 'Contributed over $100 to dreams'
    },
    'dream_maker': {
      name: 'Dream Maker',
      icon: Sparkles,
      color: 'from-purple-500 to-violet-600',
      description: 'Helped complete 5 dreams'
    },
    'super_supporter': {
      name: 'Super Supporter',
      icon: HandHeart,
      color: 'from-blue-500 to-cyan-600',
      description: 'Supported 25+ dreams'
    },

    // Dream Creator Badges
    'first_dream': {
      name: 'First Dream',
      icon: Star,
      color: 'from-yellow-400 to-yellow-600',
      description: 'Created your first dream'
    },
    'dream_achiever': {
      name: 'Dream Achiever',
      icon: Trophy,
      color: 'from-orange-500 to-red-600',
      description: 'Completed your first dream'
    },
    'serial_dreamer': {
      name: 'Serial Dreamer',
      icon: Target,
      color: 'from-indigo-500 to-purple-600',
      description: 'Created 10+ dreams'
    },
    'inspiration_master': {
      name: 'Inspiration Master',
      icon: Crown,
      color: 'from-yellow-400 to-orange-500',
      description: 'Received 100+ inspiring reactions'
    },

    // Social Badges
    'community_favorite': {
      name: 'Community Favorite',
      icon: Users,
      color: 'from-teal-500 to-cyan-600',
      description: 'Received 50+ love reactions'
    },
    'amazing_creator': {
      name: 'Amazing Creator',
      icon: Flame,
      color: 'from-red-500 to-orange-600',
      description: 'Received 25+ amazing reactions'
    },
    'influencer': {
      name: 'Influencer',
      icon: Zap,
      color: 'from-purple-600 to-pink-600',
      description: 'Have 100+ followers'
    },

    // Special Badges
    'early_adopter': {
      name: 'Early Adopter',
      icon: Award,
      color: 'from-gray-500 to-slate-600',
      description: 'One of the first 1000 users'
    },
    'magician': {
      name: 'Magician',
      icon: Sparkles,
      color: 'from-purple-500 to-pink-600',
      description: 'Premium subscriber'
    }
  };

  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base'
  };

  const iconSizes = {
    sm: 'h-3 w-3',
    md: 'h-4 w-4',
    lg: 'h-5 w-5'
  };

  if (!badges || badges.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((badgeKey, index) => {
        const badge = badgeDefinitions[badgeKey];
        if (!badge) return null;

        const IconComponent = badge.icon;

        return (
          <div
            key={`${badgeKey}-${index}`}
            className="group relative"
            title={badge.description}
          >
            <div className={`
              ${sizeClasses[size]} 
              rounded-full 
              flex 
              items-center 
              justify-center 
              bg-gradient-to-br 
              ${badge.color} 
              shadow-lg 
              hover:shadow-xl 
              transition-all 
              duration-300 
              transform 
              hover:scale-110
              cursor-pointer
            `}>
              <IconComponent className={`${iconSizes[size]} text-white`} />
            </div>

            {/* Tooltip */}
            <div className={`
              absolute 
              bottom-full 
              left-1/2 
              transform 
              -translate-x-1/2 
              mb-2 
              px-3 
              py-2 
              rounded-lg 
              backdrop-blur-lg 
              border 
              opacity-0 
              group-hover:opacity-100 
              transition-opacity 
              duration-300 
              pointer-events-none 
              z-50
              whitespace-nowrap
              ${isDarkMode 
                ? 'bg-black/80 border-white/20 text-white' 
                : 'bg-white/90 border-blue-200/50 text-slate-900'
              }
            `}>
              <div className="text-sm font-medium">{badge.name}</div>
              <div className="text-xs opacity-75">{badge.description}</div>
              
              {/* Tooltip arrow */}
              <div className={`
                absolute 
                top-full 
                left-1/2 
                transform 
                -translate-x-1/2 
                w-2 
                h-2 
                rotate-45 
                ${isDarkMode ? 'bg-black/80' : 'bg-white/90'}
              `} />
            </div>
          </div>
        );
      })}

      {showCount && badges.length > 3 && (
        <Badge className={`
          ${sizeClasses[size]} 
          rounded-full 
          flex 
          items-center 
          justify-center 
          font-light
          ${isDarkMode 
            ? 'bg-white/20 text-gray-300 border-white/30' 
            : 'bg-white/60 text-slate-600 border-blue-200/50'
          }
        `}>
          +{badges.length - 3}
        </Badge>
      )}
    </div>
  );
};

// Helper component for displaying badge counts
export const BadgeStats = ({ userBadges = [] }) => {
  const { isDarkMode } = useTheme();
  
  const badgeCategories = {
    contributor: ['first_contribution', 'generous_giver', 'dream_maker', 'super_supporter'],
    creator: ['first_dream', 'dream_achiever', 'serial_dreamer', 'inspiration_master'],
    social: ['community_favorite', 'amazing_creator', 'influencer'],
    special: ['early_adopter', 'magician']
  };

  const getCategoryCount = (category) => {
    return userBadges.filter(badge => badgeCategories[category].includes(badge)).length;
  };

  const getTotalBadges = () => userBadges.length;

  return (
    <div className="flex items-center gap-4">
      <div className={`text-center ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
        <div className="text-2xl font-light">{getTotalBadges()}</div>
        <div className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-slate-600'}`}>
          Total Badges
        </div>
      </div>
      
      <div className="flex gap-2">
        {Object.entries(badgeCategories).map(([category, badges]) => {
          const count = getCategoryCount(category);
          if (count === 0) return null;
          
          return (
            <Badge 
              key={category}
              className={`text-xs font-light ${
                isDarkMode 
                  ? 'bg-white/20 text-gray-300 border-white/30' 
                  : 'bg-white/60 text-slate-600 border-blue-200/50'
              }`}
            >
              {category}: {count}
            </Badge>
          );
        })}
      </div>
    </div>
  );
};

export default AchievementBadges;