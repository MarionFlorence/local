import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Heart,
  Sparkles,
  Flame,
  HandHeart
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../hooks/use-toast';

const DreamReactions = ({ dreamId, initialReactions = {}, onReactionUpdate }) => {
  const { isDarkMode } = useTheme();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [reactions, setReactions] = useState({
    love: initialReactions.love || { count: 0, users: [] },
    support: initialReactions.support || { count: 0, users: [] },
    amazing: initialReactions.amazing || { count: 0, users: [] },
    inspiring: initialReactions.inspiring || { count: 0, users: [] }
  });

  const [userReaction, setUserReaction] = useState(() => {
    // Find which reaction the current user has made
    for (const [type, data] of Object.entries(reactions)) {
      if (data.users.some(u => u.id === user?.id)) {
        return type;
      }
    }
    return null;
  });

  const reactionTypes = [
    {
      key: 'love',
      icon: Heart,
      emoji: '❤️',
      label: 'Love',
      color: 'text-red-500',
      hoverColor: 'hover:bg-red-500/20'
    },
    {
      key: 'support',
      icon: HandHeart,
      emoji: '👏',
      label: 'Support',
      color: 'text-blue-500',
      hoverColor: 'hover:bg-blue-500/20'
    },
    {
      key: 'amazing',
      icon: Flame,
      emoji: '🔥',
      label: 'Amazing',
      color: 'text-orange-500',
      hoverColor: 'hover:bg-orange-500/20'
    },
    {
      key: 'inspiring',
      icon: Sparkles,
      emoji: '✨',
      label: 'Inspiring',
      color: 'text-purple-500',
      hoverColor: 'hover:bg-purple-500/20'
    }
  ];

  const handleReaction = async (reactionType) => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to react to dreams",
        variant: "destructive"
      });
      return;
    }

    const newReactions = { ...reactions };
    
    // Remove previous reaction if exists
    if (userReaction) {
      newReactions[userReaction] = {
        ...newReactions[userReaction],
        count: Math.max(0, newReactions[userReaction].count - 1),
        users: newReactions[userReaction].users.filter(u => u.id !== user.id)
      };
    }

    // Add new reaction if different from current
    if (userReaction !== reactionType) {
      newReactions[reactionType] = {
        ...newReactions[reactionType],
        count: newReactions[reactionType].count + 1,
        users: [...newReactions[reactionType].users, {
          id: user.id,
          name: user.name,
          avatar: user.avatar
        }]
      };
      setUserReaction(reactionType);
      
      // Play cosmic sound
      console.log('🔊 Playing cosmic reaction sound');
      
      toast({
        title: `${reactionTypes.find(r => r.key === reactionType)?.emoji} Reaction Added!`,
        description: `You reacted with ${reactionTypes.find(r => r.key === reactionType)?.label}`,
      });
    } else {
      setUserReaction(null);
      toast({
        title: "Reaction Removed",
        description: "Your reaction has been removed",
      });
    }

    setReactions(newReactions);
    onReactionUpdate?.(dreamId, newReactions);
  };

  const getTotalReactions = () => {
    return Object.values(reactions).reduce((sum, reaction) => sum + reaction.count, 0);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-1">
        {reactionTypes.map((reaction) => {
          const IconComponent = reaction.icon;
          const hasReacted = userReaction === reaction.key;
          const count = reactions[reaction.key]?.count || 0;
          
          return (
            <Button
              key={reaction.key}
              variant="ghost"
              size="sm"
              onClick={() => handleReaction(reaction.key)}
              className={`gap-1 rounded-full transition-all duration-300 transform hover:scale-110 ${
                hasReacted 
                  ? isDarkMode
                    ? `bg-white/20 ${reaction.color} border border-white/30`
                    : `bg-white/60 ${reaction.color} border border-blue-200/50`
                  : isDarkMode
                    ? `text-gray-400 hover:text-white hover:bg-white/10 ${reaction.hoverColor}`
                    : `text-slate-500 hover:text-slate-900 hover:bg-white/50 ${reaction.hoverColor}`
              }`}
            >
              <IconComponent className="h-4 w-4" />
              <span className="text-sm">{reaction.emoji}</span>
              {count > 0 && (
                <Badge className={`ml-1 w-5 h-5 p-0 text-xs flex items-center justify-center ${
                  hasReacted
                    ? 'bg-white/30 text-white'
                    : isDarkMode 
                      ? 'bg-gray-500/20 text-gray-400' 
                      : 'bg-gray-100 text-gray-600'
                }`}>
                  {count}
                </Badge>
              )}
            </Button>
          );
        })}
      </div>

      {getTotalReactions() > 0 && (
        <div className={`text-xs font-light ${
          isDarkMode ? 'text-gray-400' : 'text-slate-500'
        }`}>
          {getTotalReactions()} {getTotalReactions() === 1 ? 'reaction' : 'reactions'}
        </div>
      )}
    </div>
  );
};

export default DreamReactions;