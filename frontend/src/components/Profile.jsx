import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { 
  Camera, 
  Save, 
  Eye, 
  EyeOff, 
  Instagram, 
  Facebook, 
  Youtube,
  Share,
  Shield,
  Users,
  Ban,
  Check,
  X,
  Upload
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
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

const Profile = () => {
  const { isDarkMode } = useTheme();
  const { user } = useAuth();
  const { toast } = useToast();
  
  // Load profile data from localStorage with fallback to defaults
  const [profileData, setProfileData] = useState(() => {
    const savedProfile = localStorage.getItem('dreamshare-profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        // Merge with user data and ensure all fields exist
        return {
          name: user?.name || parsed.name || 'Test User',
          email: user?.email || parsed.email || 'test@example.com',
          bio: parsed.bio || 'Dream big, share your wishes, and help others make theirs come true! ✨',
          location: parsed.location || '',
          website: parsed.website || '',
          profilePhoto: parsed.profilePhoto || user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=test&backgroundColor=b6e3f4',
          socialLinks: {
            instagram: parsed.socialLinks?.instagram || '',
            tiktok: parsed.socialLinks?.tiktok || '',
            facebook: parsed.socialLinks?.facebook || '',
            threads: parsed.socialLinks?.threads || '',
            x: parsed.socialLinks?.x || '',
            youtube: parsed.socialLinks?.youtube || ''
          },
          socialVisibility: {
            instagram: parsed.socialVisibility?.instagram !== undefined ? parsed.socialVisibility.instagram : true,
            tiktok: parsed.socialVisibility?.tiktok !== undefined ? parsed.socialVisibility.tiktok : true,
            facebook: parsed.socialVisibility?.facebook !== undefined ? parsed.socialVisibility.facebook : false,
            threads: parsed.socialVisibility?.threads !== undefined ? parsed.socialVisibility.threads : true,
            x: parsed.socialVisibility?.x !== undefined ? parsed.socialVisibility.x : true,
            youtube: parsed.socialVisibility?.youtube !== undefined ? parsed.socialVisibility.youtube : false
          },
          privacySettings: {
            showFollowerCount: parsed.privacySettings?.showFollowerCount !== undefined ? parsed.privacySettings.showFollowerCount : true,
            showFollowingCount: parsed.privacySettings?.showFollowingCount !== undefined ? parsed.privacySettings.showFollowingCount : true,
            showCompletedDreams: parsed.privacySettings?.showCompletedDreams !== undefined ? parsed.privacySettings.showCompletedDreams : true,
            showRecentDreams: parsed.privacySettings?.showRecentDreams !== undefined ? parsed.privacySettings.showRecentDreams : true
          }
        };
      } catch (error) {
        console.warn('Failed to parse saved profile data:', error);
        // Fall back to defaults if parsing fails
      }
    }
    
    // Default profile data
    return {
      name: user?.name || 'Test User',
      email: user?.email || 'test@example.com',
      bio: 'Dream big, share your wishes, and help others make theirs come true! ✨',
      location: '',
      website: '',
      profilePhoto: user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=test&backgroundColor=b6e3f4',
      socialLinks: {
        instagram: '',
        tiktok: '',
        facebook: '',
        threads: '',
        x: '',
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
      }
    };
  });

  const [pendingRequests] = useState([
    {
      id: '1',
      user: { name: 'Alex Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
      item: 'MacBook Pro 14"',
      amount: 1749,
      wishlist: 'Birthday Wishlist 2024',
      timestamp: '2 hours ago'
    },
    {
      id: '2', 
      user: { name: 'Sarah Johnson', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
      item: 'AirPods Pro',
      amount: 179,
      wishlist: 'Birthday Wishlist 2024',
      timestamp: '5 hours ago'
    }
  ]);

  const [blockedUsers] = useState([
    { id: '1', name: 'Spam User', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=spam', blockedAt: '2 days ago' }
  ]);

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast({
          title: "File Too Large",
          description: "Please choose an image smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }

      // Check file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid File Type",
          description: "Please choose an image file (PNG, JPG, GIF, etc.).",
          variant: "destructive",
        });
        return; 
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const newProfileData = {
          ...profileData,
          profilePhoto: e.target.result
        };
        setProfileData(newProfileData);
        
        // Save immediately after photo upload
        try {
          localStorage.setItem('dreamshare-profile', JSON.stringify(newProfileData));
          
          // Update user context
          if (user) {
            const savedUser = localStorage.getItem('wishlist-user');
            if (savedUser) {
              const userData = JSON.parse(savedUser);
              userData.avatar = e.target.result;
              localStorage.setItem('wishlist-user', JSON.stringify(userData));
            }
          }
          
          toast({
            title: "📸 Photo Updated!",
            description: "Your profile photo has been updated and saved successfully.",
            duration: 3000,
          });
        } catch (error) {
          console.error('Failed to save photo:', error);
          toast({
            title: "❌ Save Failed",
            description: "Photo uploaded but couldn't save. Please click Save Profile.",
            variant: "destructive",
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSocialLinkChange = (platform, value) => {
    const newProfileData = {
      ...profileData,
      socialLinks: {
        ...profileData.socialLinks,
        [platform]: value
      }
    };
    setProfileData(newProfileData);
    
    // Auto-save social links changes
    try {
      localStorage.setItem('dreamshare-profile', JSON.stringify(newProfileData));
    } catch (error) {
      console.error('Failed to auto-save social link:', error);
    }
  };

  const handleVisibilityToggle = (platform) => {
    const newProfileData = {
      ...profileData,
      socialVisibility: {
        ...profileData.socialVisibility,
        [platform]: !profileData.socialVisibility[platform]
      }
    };
    setProfileData(newProfileData);
    
    // Auto-save visibility changes
    try {
      localStorage.setItem('dreamshare-profile', JSON.stringify(newProfileData));
      toast({
        title: `${platform.charAt(0).toUpperCase() + platform.slice(1)} Visibility Updated`,
        description: `Your ${platform} link is now ${newProfileData.socialVisibility[platform] ? 'visible' : 'hidden'} on your profile.`,
        duration: 2000,
      });
    } catch (error) {
      console.error('Failed to auto-save visibility:', error);
    }
  };

  const handlePrivacyToggle = (setting) => {
    const newProfileData = {
      ...profileData,
      privacySettings: {
        ...profileData.privacySettings,
        [setting]: !profileData.privacySettings[setting]
      }
    };
    setProfileData(newProfileData);
    
    // Auto-save privacy changes
    try {
      localStorage.setItem('dreamshare-profile', JSON.stringify(newProfileData));
      const settingNames = {
        showFollowerCount: 'Follower Count',
        showFollowingCount: 'Following Count', 
        showCompletedDreams: 'Completed Dreams',
        showRecentDreams: 'Recent Dreams'
      };
      toast({
        title: `Privacy Updated`,
        description: `${settingNames[setting]} is now ${newProfileData.privacySettings[setting] ? 'visible' : 'hidden'} on your public profile.`,
        duration: 2000,
      });
    } catch (error) {
      console.error('Failed to auto-save privacy setting:', error);
    }
  };

  const handleRequestResponse = (requestId, action) => {
    toast({
      title: action === 'accept' ? "Request Accepted!" : "Request Declined",
      description: action === 'accept' 
        ? "The contributor can now proceed with the payment." 
        : "The request has been declined and the user notified.",
    });
  };

  const handleBlockUser = (userId) => {
    toast({
      title: "User Blocked",
      description: "This user will no longer be able to contribute to your wishlists.",
      variant: "destructive"
    });
  };

  const saveProfile = () => {
    try {
      // Save profile data to localStorage
      localStorage.setItem('dreamshare-profile', JSON.stringify(profileData));
      
      // Also update the user context if available (for avatar)
      if (user && profileData.profilePhoto !== user.avatar) {
        // In a real app, this would make an API call to update the user
        // For now, we'll update localStorage user data
        const savedUser = localStorage.getItem('wishlist-user');
        if (savedUser) {
          const userData = JSON.parse(savedUser);
          userData.avatar = profileData.profilePhoto;
          userData.name = profileData.name;
          localStorage.setItem('wishlist-user', JSON.stringify(userData));
        }
      }
      
      toast({
        title: "✅ Profile Saved!",
        description: "Your profile has been updated successfully and saved.",
        duration: 3000,
      });
    } catch (error) {
      console.error('Failed to save profile:', error);
      toast({
        title: "❌ Save Failed",
        description: "There was an error saving your profile. Please try again.",
        variant: "destructive",
        duration: 3000,
      });
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-1000 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900' 
        : 'bg-gradient-to-br from-white via-blue-50/20 to-white'
    }`}>
      
      {/* Liquid Glass Light Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {isDarkMode ? (
          <>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full border border-blue-400/20 animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/5 w-72 h-72 rounded-full border border-violet-400/25 animate-pulse delay-2000"></div>
            <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl animate-pulse delay-3000"></div>
          </>
        ) : (
          <>
            <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full border border-blue-200/30 animate-pulse"></div>
            <div className="absolute bottom-1/3 left-1/5 w-72 h-72 rounded-full border border-violet-200/35 animate-pulse delay-2000"></div>
            <div className="absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-gradient-to-r from-blue-100/50 to-indigo-100/50 blur-3xl animate-pulse delay-3000"></div>
          </>
        )}
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* Header */}
          <div className="text-center">
            <h1 className={`text-4xl md:text-5xl font-light mb-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Profile Settings
            </h1>
            <p className={`text-lg font-light ${
              isDarkMode ? 'text-gray-400' : 'text-slate-600'
            }`}>
              Manage your profile, social links, and privacy settings
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Basic Profile */}
              <Card className={`backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                <CardHeader>
                  <CardTitle className={`text-xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  
                  {/* Profile Photo */}
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <img 
                        src={profileData.profilePhoto} 
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover border-4 border-white/30"
                      />
                      <label className={`absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 transform hover:scale-110 ${
                        isDarkMode 
                          ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black' 
                          : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                      }`}>
                        <Camera className="h-4 w-4" />
                        <input 
                          type="file" 
                          accept="image/*" 
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <div>
                      <h3 className={`text-lg font-medium ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        Profile Photo
                      </h3>
                      <p className={`text-sm font-light ${
                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                      }`}>
                        Click the camera icon to upload a new photo
                      </p>
                    </div>
                  </div>

                  {/* Form Fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className={`${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                        Full Name
                      </Label>
                      <Input
                        value={profileData.name}
                        onChange={(e) => setProfileData(prev => ({...prev, name: e.target.value}))}
                        className={`backdrop-blur-lg ${
                          isDarkMode 
                            ? 'bg-white/10 border-white/20 text-white' 
                            : 'bg-white/60 border-blue-200/50 text-slate-900'
                        }`}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className={`${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                        Email
                      </Label>
                      <Input
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({...prev, email: e.target.value}))}
                        className={`backdrop-blur-lg ${
                          isDarkMode 
                            ? 'bg-white/10 border-white/20 text-white' 
                            : 'bg-white/60 border-blue-200/50 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className={`${isDarkMode ? 'text-gray-300' : 'text-slate-600'}`}>
                      Bio
                    </Label>
                    <Input
                      value={profileData.bio}
                      onChange={(e) => setProfileData(prev => ({...prev, bio: e.target.value}))}
                      className={`backdrop-blur-lg ${
                        isDarkMode 
                          ? 'bg-white/10 border-white/20 text-white' 
                          : 'bg-white/60 border-blue-200/50 text-slate-900'
                      }`}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Social Media Links */}
              <Card className={`backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                <CardHeader>
                  <CardTitle className={`text-xl font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Social Media Links
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(profileData.socialLinks).map(([platform, url]) => {
                    const IconComponent = SocialIcons[platform];
                    return (
                      <div key={platform} className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          isDarkMode ? 'bg-white/20' : 'bg-white/60'
                        }`}>
                          <IconComponent className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <Input
                            placeholder={`Your ${platform} profile URL`}
                            value={url}
                            onChange={(e) => handleSocialLinkChange(platform, e.target.value)}
                            className={`backdrop-blur-lg ${
                              isDarkMode 
                                ? 'bg-white/10 border-white/20 text-white' 
                                : 'bg-white/60 border-blue-200/50 text-slate-900'
                            }`}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={profileData.socialVisibility[platform]}
                            onCheckedChange={() => handleVisibilityToggle(platform)}
                          />
                          {profileData.socialVisibility[platform] ? (
                            <Eye className="h-4 w-4 text-green-500" />
                          ) : (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Privacy Settings */}
              <Card className={`backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                <CardHeader>
                  <CardTitle className={`text-xl font-light flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <Shield className="h-5 w-5" />
                    Public Profile Privacy
                  </CardTitle>
                  <p className={`text-sm font-light ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    Control what others can see on your public profile
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: 'showFollowerCount', label: 'Follower Count', desc: 'Show how many people follow you' },
                    { key: 'showFollowingCount', label: 'Following Count', desc: 'Show how many people you follow' },
                    { key: 'showCompletedDreams', label: 'Completed Dreams', desc: 'Show how many dreams you\'ve completed' },
                    { key: 'showRecentDreams', label: 'Recent Dreams', desc: 'Show your recent dream lists and progress' }
                  ].map((setting) => (
                    <div key={setting.key} className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className={`text-sm font-medium ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {setting.label}
                        </h4>
                        <p className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          {setting.desc}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Switch
                          checked={profileData.privacySettings[setting.key]}
                          onCheckedChange={() => handlePrivacyToggle(setting.key)}
                        />
                        {profileData.privacySettings[setting.key] ? (
                          <Eye className="h-4 w-4 text-green-500" />
                        ) : (
                          <EyeOff className="h-4 w-4 text-gray-400" />
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              
              {/* Pending Requests */}
              <Card className={`backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                <CardHeader>
                  <CardTitle className={`text-lg font-light flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <Shield className="h-5 w-5" />
                    Pending Requests
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className={`p-4 rounded-lg backdrop-blur-lg ${
                      isDarkMode ? 'bg-white/10' : 'bg-white/60'
                    }`}>
                      <div className="flex items-start gap-3 mb-3">
                        <img 
                          src={request.user.avatar} 
                          alt={request.user.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="flex-1">
                          <p className={`text-sm font-medium ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            {request.user.name}
                          </p>
                          <p className={`text-xs ${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            wants to fulfill "{request.item}" for ${request.amount}
                          </p>
                          <p className={`text-xs ${
                            isDarkMode ? 'text-gray-500' : 'text-slate-500'
                          }`}>
                            {request.timestamp}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => handleRequestResponse(request.id, 'accept')}
                          className={`flex-1 gap-1 rounded-full font-light border-0 ${
                            isDarkMode 
                              ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white' 
                              : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white'
                          }`}
                        >
                          <Check className="h-3 w-3" />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleRequestResponse(request.id, 'decline')}
                          className={`flex-1 gap-1 rounded-full font-light backdrop-blur-lg ${
                            isDarkMode 
                              ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                              : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                          }`}
                        >
                          <X className="h-3 w-3" />
                          Decline
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Blocked Users */}
              <Card className={`backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                <CardHeader>
                  <CardTitle className={`text-lg font-light flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <Ban className="h-5 w-5" />
                    Blocked Users
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {blockedUsers.map((user) => (
                    <div key={user.id} className={`flex items-center justify-between p-3 rounded-lg backdrop-blur-lg ${
                      isDarkMode ? 'bg-white/10' : 'bg-white/60'
                    }`}>
                      <div className="flex items-center gap-3">
                        <img 
                          src={user.avatar} 
                          alt={user.name}
                          className="w-8 h-8 rounded-full opacity-50"
                        />
                        <div>
                          <p className={`text-sm font-medium ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            {user.name}
                          </p>
                          <p className={`text-xs ${
                            isDarkMode ? 'text-gray-500' : 'text-slate-500'
                          }`}>
                            Blocked {user.blockedAt}
                          </p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className={`text-xs rounded-full backdrop-blur-lg ${
                          isDarkMode 
                            ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                            : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                        }`}
                      >
                        Unblock
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Save Button */}
          <div className="text-center">
            <Button
              onClick={saveProfile}
              className={`gap-2 px-8 py-3 rounded-full font-light shadow-xl border-0 transition-all duration-500 transform hover:scale-105 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                  : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
              }`}
            >
              <Save className="h-4 w-4" />
              Save Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;