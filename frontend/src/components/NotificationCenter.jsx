import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Bell, 
  X, 
  Heart, 
  Gift, 
  Sparkles,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
  Trash2,
  MessageCircle
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../hooks/use-toast';

// Social media icons mapping
const SocialIcons = {
  instagram: Instagram,
  tiktok: () => <span className="text-xs font-bold">TT</span>,
  facebook: Facebook,
  threads: () => <span className="text-xs font-bold">@</span>,
  x: () => <span className="text-xs font-bold">𝕏</span>,
  youtube: Youtube
};

const NotificationCenter = ({ isOpen, onClose }) => {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'donation',
      contributor: {
        name: 'Alex Chen',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        socialLinks: {
          tiktok: 'https://tiktok.com/@alexchen',
          instagram: 'https://instagram.com/alexchen'
        }
      },
      amount: 25,
      item: 'MacBook Pro 14"',
      message: 'Hope this helps you achieve your creative dreams! 🚀',
      timestamp: '2 minutes ago',
      read: false
    },
    {
      id: '2',
      type: 'wishFulfilled',
      contributor: {
        name: 'Sarah Johnson',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
        socialLinks: {
          instagram: 'https://instagram.com/sarahj',
          youtube: 'https://youtube.com/@sarahj'
        }
      },
      amount: 179,
      item: 'AirPods Pro',
      message: 'Enjoy your new headphones! 🎵',
      timestamp: '1 hour ago',
      read: false
    },
    {
      id: '3',
      type: 'donation',
      contributor: {
        name: 'Maria Rodriguez',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
        socialLinks: {
          facebook: 'https://facebook.com/maria.rodriguez',
          threads: 'https://threads.net/@mariarodriguez'
        }
      },
      amount: 50,
      item: 'Art Supplies Set',
      message: 'Supporting fellow artists! Keep creating! ✨',
      timestamp: '3 hours ago',
      read: true
    }
  ]);

  // Cosmic sound effects
  const playCosmicSound = (type) => {
    console.log(`🔊 Playing cosmic ${type} sound effect`);
    // In a real implementation:
    // const audio = new Audio(`/sounds/cosmic-${type}.mp3`);
    // audio.play();
  };

  useEffect(() => {
    // Play cosmic notification sound when new notifications arrive
    const unreadNotifications = notifications.filter(n => !n.read);
    if (unreadNotifications.length > 0 && isOpen) {
      playCosmicSound('notification');
    }
  }, [notifications, isOpen]);

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const deleteNotification = (notificationId) => {
    setNotifications(prev => 
      prev.filter(notification => notification.id !== notificationId)
    );
    toast({
      title: "Notification Deleted",
      description: "The notification has been removed.",
    });
  };

  const deleteMessage = (notificationId) => {
    setNotifications(prev => 
      prev.map(notification => 
        notification.id === notificationId 
          ? { ...notification, message: null }
          : notification
      )
    );
    toast({
      title: "Message Deleted",
      description: "The personal message has been removed.",
    });
  };

  const openSocialLink = (platform, url) => {
    window.open(url, '_blank');
    playCosmicSound('click');
  };

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'donation':
        return <Heart className="h-4 w-4 text-pink-500" />;
      case 'wishFulfilled':
        return <Sparkles className="h-4 w-4 text-yellow-500" />;
      default:
        return <Gift className="h-4 w-4 text-blue-500" />;
    }
  };

  const getNotificationTitle = (notification) => {
    switch (notification.type) {
      case 'donation':
        return `${notification.contributor.name} contributed $${notification.amount}`;
      case 'wishFulfilled':
        return `${notification.contributor.name} made your wish come true!`;
      default:
        return 'New notification';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className={`w-full max-w-md max-h-[80vh] backdrop-blur-xl border shadow-2xl ${
        isDarkMode 
          ? 'bg-slate-900/80 border-white/20' 
          : 'bg-white/80 border-blue-200/40'
      }`}>
        <div className="flex items-center justify-between p-6 border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-purple-500 to-pink-600' 
                : 'bg-gradient-to-br from-blue-500 to-indigo-600'
            }`}>
              <Bell className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className={`text-lg font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Notifications
              </h2>
              <p className={`text-xs ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                {notifications.filter(n => !n.read).length} unread
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className={`rounded-full ${
              isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/20' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="overflow-y-auto max-h-96">
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className={`h-12 w-12 mx-auto mb-3 ${
                isDarkMode ? 'text-gray-600' : 'text-slate-400'
              }`} />
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                No notifications yet
              </p>
            </div>
          ) : (
            <div className="space-y-1 p-3">
              {notifications.map((notification) => (
                <Card 
                  key={notification.id}
                  className={`backdrop-blur-lg border transition-all duration-300 hover:scale-[1.02] cursor-pointer ${
                    notification.read
                      ? isDarkMode 
                        ? 'bg-white/5 border-white/10' 
                        : 'bg-white/30 border-blue-200/30'
                      : isDarkMode 
                        ? 'bg-white/10 border-white/20 shadow-lg' 
                        : 'bg-white/60 border-blue-200/50 shadow-lg'
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Profile Photo */}
                      <div className="relative">
                        <img 
                          src={notification.contributor.avatar}
                          alt={notification.contributor.name}
                          className="w-10 h-10 rounded-full border-2 border-white/30"
                        />
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white flex items-center justify-center">
                          {getNotificationIcon(notification.type)}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className={`text-sm font-medium ${
                              isDarkMode ? 'text-white' : 'text-slate-900'
                            }`}>
                              {getNotificationTitle(notification)}
                            </p>
                            <p className={`text-xs ${
                              isDarkMode ? 'text-gray-400' : 'text-slate-600'
                            }`}>
                              for "{notification.item}"
                            </p>
                            <p className={`text-xs ${
                              isDarkMode ? 'text-gray-500' : 'text-slate-500'
                            }`}>
                              {notification.timestamp}
                            </p>
                          </div>
                          
                          {!notification.read && (
                            <Badge className="w-2 h-2 p-0 bg-blue-500 rounded-full" />
                          )}
                        </div>

                        {/* Personal Message */}
                        {notification.message && (
                          <div className={`mt-3 p-3 rounded-lg backdrop-blur-lg ${
                            isDarkMode ? 'bg-white/10' : 'bg-white/40'
                          }`}>
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-2 flex-1">
                                <MessageCircle className={`h-3 w-3 mt-0.5 flex-shrink-0 ${
                                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                                }`} />
                                <p className={`text-xs ${
                                  isDarkMode ? 'text-gray-300' : 'text-slate-700'
                                }`}>
                                  "{notification.message}"
                                </p>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteMessage(notification.id);
                                }}
                                className={`p-0 h-auto ml-2 ${
                                  isDarkMode ? 'text-gray-500 hover:text-red-400' : 'text-slate-500 hover:text-red-600'
                                }`}
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        )}

                        {/* Social Links */}
                        <div className="flex items-center gap-2 mt-3">
                          <p className={`text-xs ${
                            isDarkMode ? 'text-gray-500' : 'text-slate-500'
                          }`}>
                            Follow:
                          </p>
                          {Object.entries(notification.contributor.socialLinks).map(([platform, url]) => {
                            const IconComponent = SocialIcons[platform];
                            return (
                              <Button
                                key={platform}
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openSocialLink(platform, url);
                                }}
                                className={`p-1 h-auto rounded-full transition-all duration-300 transform hover:scale-110 ${
                                  isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/20' : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                                }`}
                              >
                                <IconComponent className="h-3 w-3" />
                              </Button>
                            );
                          })}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                            className={`p-1 h-auto ml-auto rounded-full ${
                              isDarkMode ? 'text-gray-500 hover:text-red-400 hover:bg-red-500/10' : 'text-slate-500 hover:text-red-600 hover:bg-red-100'
                            }`}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`p-4 border-t ${
          isDarkMode ? 'border-white/20' : 'border-blue-200/30'
        }`}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setNotifications(prev => prev.map(n => ({ ...n, read: true })));
              toast({
                title: "All notifications marked as read",
                description: "Your notification center is now clear.",
              });
            }}
            className={`w-full rounded-full font-light ${
              isDarkMode 
                ? 'text-gray-400 hover:text-white hover:bg-white/20' 
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            Mark all as read
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default NotificationCenter;