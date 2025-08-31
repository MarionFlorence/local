import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { 
  Heart, 
  Share2, 
  Instagram, 
  Facebook, 
  Youtube,
  Users,
  Calendar,
  MapPin,
  Globe,
  ArrowLeft,
  Gift
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../hooks/use-toast';

// Social media icons mapping
const SocialIcons = {
  instagram: Instagram,
  tiktok: () => <span className="text-sm font-bold">TT</span>,
  facebook: Facebook,
  threads: () => <span className="text-sm font-bold">@</span>,
  x: () => <span className="text-sm font-bold">𝕏</span>,
  youtube: Youtube
};

const PublicProfile = ({ userId, onBack }) => {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();
  const [isFollowing, setIsFollowing] = useState(false);
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    // Load profile data (in real app, this would be an API call)
    const loadProfile = () => {
      if (userId === 'demo-user') {
        // Demo user profile
        setProfileData({
          id: 'demo-user',
          name: 'Alex Dream Maker',
          email: 'alex@dreamshare.com',
          bio: 'Helping others achieve their dreams, one wish at a time! ✨ Travel enthusiast, tech lover, and dream enabler.',
          location: 'San Francisco, CA',
          website: 'https://alexdreams.com',
          profilePhoto: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex&backgroundColor=c0aede',
          joinedDate: '2024-01-15',
          stats: {
            dreamsCreated: 12,
            dreamsCompleted: 8,
            totalContributed: 4250,
            followers: 324,
            following: 89
          },
          socialLinks: {
            instagram: 'alexdreamer',
            tiktok: 'alexdreams',
            facebook: '',
            threads: 'alexdreamer',
            x: 'alexdreammaker',
            youtube: ''
          },
          socialVisibility: {
            instagram: true,
            tiktok: true,
            facebook: false,
            threads: true,
            x: true,
            youtube: false
          },
          privacySettings: {
            showFollowerCount: true,
            showFollowingCount: true,
            showCompletedDreams: true,
            showRecentDreams: true
          },
          recentDreams: [
            {
              title: 'Photography Equipment',
              description: 'Professional camera gear for travel photography',
              progress: 75,
              target: 3500,
              raised: 2625
            },
            {
              title: 'Volunteer Trip to Peru',
              description: 'Educational volunteer work in rural communities',
              progress: 45,
              target: 2800,
              raised: 1260
            }
          ]
        });
      } else {
        // Try to load from localStorage (current user viewing their own profile)
        const savedProfile = localStorage.getItem('dreamshare-profile');
        if (savedProfile) {
          const parsed = JSON.parse(savedProfile);
          setProfileData({
            id: 'current-user',
            ...parsed,
            joinedDate: '2024-02-01',
            stats: {
              dreamsCreated: 3,
              dreamsCompleted: 1,
              totalContributed: 180,
              followers: 12,
              following: 23
            },
            privacySettings: {
              showFollowerCount: parsed.privacySettings?.showFollowerCount !== undefined ? parsed.privacySettings.showFollowerCount : true,
              showFollowingCount: parsed.privacySettings?.showFollowingCount !== undefined ? parsed.privacySettings.showFollowingCount : true,
              showCompletedDreams: parsed.privacySettings?.showCompletedDreams !== undefined ? parsed.privacySettings.showCompletedDreams : true,
              showRecentDreams: parsed.privacySettings?.showRecentDreams !== undefined ? parsed.privacySettings.showRecentDreams : true
            },
            recentDreams: [
              {
                title: 'Birthday Wishlist 2024',
                description: 'Things I would love for my birthday this year',
                progress: 26,
                target: 1250,
                raised: 320
              }
            ]
          });
        }
      }
    };

    loadProfile();
  }, [userId]);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    toast({
      title: isFollowing ? "Unfollowed" : "Following!",
      description: isFollowing 
        ? `You unfollowed ${profileData.name}` 
        : `You are now following ${profileData.name}`,
      duration: 2000,
    });
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/profile/${userId}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profileData.name}'s Profile - DreamShare`,
          text: `Check out ${profileData.name}'s dreams and help make them come true!`,
          url: url,
        });
      } catch (error) {
        // User cancelled share or error occurred
      }
    } else {
      // Fallback: copy to clipboard
      try {
        await navigator.clipboard.writeText(url);
        toast({
          title: "Link Copied!",
          description: "Profile link has been copied to your clipboard.",
        });
      } catch (error) {
        toast({
          title: "Share Link",
          description: url,
          duration: 5000,
        });
      }
    }
  };

  if (!profileData) {
    return (
      <div className={`min-h-screen p-6 ${
        isDarkMode 
          ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900' 
          : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
      }`}>
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            <div className={`h-32 rounded-3xl mb-8 ${
              isDarkMode ? 'bg-white/20' : 'bg-white/60'
            }`}></div>
            <div className={`h-64 rounded-3xl ${
              isDarkMode ? 'bg-white/20' : 'bg-white/60'
            }`}></div>
          </div>
        </div>
      </div>
    );
  }

  const visibleSocialLinks = Object.entries(profileData.socialLinks)
    .filter(([platform, link]) => link && profileData.socialVisibility[platform]);

  return (
    <div className={`min-h-screen p-6 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Button */}
        {onBack && (
          <Button
            onClick={onBack}
            variant="ghost"
            className={`gap-2 ${
              isDarkMode 
                ? 'text-gray-300 hover:text-white hover:bg-white/20' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        )}

        {/* Profile Header */}
        <Card className={`backdrop-blur-xl border shadow-2xl rounded-3xl ${
          isDarkMode 
            ? 'bg-white/10 border-white/20' 
            : 'bg-white/60 border-blue-200/40'
        }`}>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              {/* Avatar */}
              <Avatar className="w-24 h-24 rounded-2xl border-4 border-white/30">
                <AvatarImage src={profileData.profilePhoto} alt={profileData.name} />
                <AvatarFallback className={`text-2xl font-light text-white ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-pink-500 to-violet-600' 
                    : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                }`}>
                  {profileData.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              {/* Profile Info */}
              <div className="flex-1 space-y-4">
                <div>
                  <h1 className={`text-3xl font-light mb-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {profileData.name}
                  </h1>
                  <p className={`text-lg ${
                    isDarkMode ? 'text-gray-300' : 'text-slate-700'
                  }`}>
                    {profileData.bio}
                  </p>
                </div>

                {/* Meta Information */}
                <div className="flex flex-wrap gap-4 text-sm">
                  {profileData.location && (
                    <div className={`flex items-center gap-1 ${
                      isDarkMode ? 'text-gray-400' : 'text-slate-600'
                    }`}>
                      <MapPin className="h-4 w-4" />
                      {profileData.location}
                    </div>
                  )}
                  {profileData.website && (
                    <div className={`flex items-center gap-1 ${
                      isDarkMode ? 'text-gray-400' : 'text-slate-600'
                    }`}>
                      <Globe className="h-4 w-4" />
                      <a href={profileData.website} target="_blank" rel="noopener noreferrer" 
                         className="hover:underline">
                        {profileData.website.replace('https://', '')}
                      </a>
                    </div>
                  )}
                  <div className={`flex items-center gap-1 ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    <Calendar className="h-4 w-4" />
                    Joined {new Date(profileData.joinedDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </div>
                </div>

                {/* Social Links */}
                {visibleSocialLinks.length > 0 && (
                  <div className="flex flex-wrap gap-3">
                    {visibleSocialLinks.map(([platform, link]) => {
                      const IconComponent = SocialIcons[platform];
                      return (
                        <Button
                          key={platform}
                          variant="outline"
                          size="sm"
                          asChild
                          className={`gap-2 rounded-full ${
                            isDarkMode 
                              ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                              : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                          }`}
                        >
                          <a href={`https://${platform}.com/${link}`} target="_blank" rel="noopener noreferrer">
                            <IconComponent className="h-4 w-4" />
                            {platform}
                          </a>
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  onClick={handleFollow}
                  className={`gap-2 px-6 py-2 rounded-full font-light transition-all duration-500 transform hover:scale-105 ${
                    isFollowing
                      ? isDarkMode
                        ? 'bg-white/20 border-white/30 text-gray-300 hover:bg-white/30'
                        : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                      : isDarkMode
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                        : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                  }`}
                  variant={isFollowing ? "outline" : "default"}
                >
                  <Users className="h-4 w-4" />
                  {isFollowing ? 'Following' : 'Follow'}
                </Button>
                <Button
                  onClick={handleShare}
                  variant="outline"
                  className={`p-3 rounded-full ${
                    isDarkMode 
                      ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                      : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                  }`}
                >
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className={`grid gap-4 mt-8 pt-8 border-t border-white/20 ${
              // Dynamic grid columns based on visible stats
              [
                profileData.stats.dreamsCreated !== undefined, // Always show dreams created
                profileData.privacySettings?.showCompletedDreams !== false,
                profileData.privacySettings?.showFollowerCount !== false,
                profileData.privacySettings?.showFollowingCount !== false
              ].filter(Boolean).length === 4 
                ? 'grid-cols-2 md:grid-cols-4'
                : [
                    profileData.stats.dreamsCreated !== undefined,
                    profileData.privacySettings?.showCompletedDreams !== false,
                    profileData.privacySettings?.showFollowerCount !== false,
                    profileData.privacySettings?.showFollowingCount !== false
                  ].filter(Boolean).length === 3
                  ? 'grid-cols-1 md:grid-cols-3'
                  : [
                      profileData.stats.dreamsCreated !== undefined,
                      profileData.privacySettings?.showCompletedDreams !== false,
                      profileData.privacySettings?.showFollowerCount !== false,
                      profileData.privacySettings?.showFollowingCount !== false
                    ].filter(Boolean).length === 2
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1'
            }`}>
              {/* Dreams Created - Always visible */}
              <div className="text-center">
                <div className={`text-2xl font-light ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {profileData.stats.dreamsCreated}
                </div>
                <div className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  Dreams Created
                </div>
              </div>

              {/* Completed Dreams - Conditional */}
              {profileData.privacySettings?.showCompletedDreams !== false && (
                <div className="text-center">
                  <div className={`text-2xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'  
                  }`}>
                    {profileData.stats.dreamsCompleted}
                  </div>
                  <div className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Completed
                  </div>
                </div>
              )}

              {/* Followers - Conditional */}
              {profileData.privacySettings?.showFollowerCount !== false && (
                <div className="text-center">
                  <div className={`text-2xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {profileData.stats.followers}
                  </div>
                  <div className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Followers
                  </div>
                </div>
              )}

              {/* Following - Conditional */}
              {profileData.privacySettings?.showFollowingCount !== false && (
                <div className="text-center">
                  <div className={`text-2xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    {profileData.stats.following}
                  </div>
                  <div className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Following
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Dreams - Conditional */}
        {profileData.privacySettings?.showRecentDreams !== false && (
          <Card className={`backdrop-blur-xl border shadow-2xl rounded-3xl ${
            isDarkMode 
              ? 'bg-white/10 border-white/20' 
              : 'bg-white/60 border-blue-200/40'
          }`}>
            <CardHeader>
              <CardTitle className={`text-2xl font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Recent Dreams
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {profileData.recentDreams.map((dream, index) => (
                <div key={index} className={`p-6 rounded-2xl backdrop-blur-lg ${
                  isDarkMode ? 'bg-white/10' : 'bg-white/60'
                }`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className={`text-lg font-medium ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {dream.title}
                      </h3>
                      <p className={`text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                      }`}>
                        {dream.description}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`gap-2 rounded-full ${
                        isDarkMode 
                          ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black border-0'
                          : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black border-0'
                      }`}
                    >
                      <Gift className="h-4 w-4" />
                      Contribute
                    </Button>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className={isDarkMode ? 'text-gray-400' : 'text-slate-600'}>
                        ${dream.raised.toLocaleString()} raised
                      </span>
                      <span className={isDarkMode ? 'text-gray-400' : 'text-slate-600'}>
                        ${dream.target.toLocaleString()} goal
                      </span>
                    </div>
                    <div className={`h-3 rounded-full backdrop-blur-lg ${
                      isDarkMode ? 'bg-white/20' : 'bg-white/40'
                    }`}>
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500`}
                        style={{ width: `${dream.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-center">
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                        {dream.progress}% Complete
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default PublicProfile;