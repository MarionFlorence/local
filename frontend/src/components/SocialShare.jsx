import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { 
  Share2, 
  Instagram, 
  Facebook, 
  Youtube,
  Copy,
  MessageCircle
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../hooks/use-toast';

const SocialShare = ({ wishlist, isOpen, onClose }) => {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();

  if (!isOpen) return null;

  const shareUrl = `${window.location.origin}/wishlist/${wishlist.id}`;
  const shareText = `Check out my wishlist "${wishlist.title}" - help me make my dreams come true! 🌟`;

  const socialPlatforms = [
    {
      name: 'Instagram',
      icon: Instagram,
      color: 'from-pink-500 to-purple-600',
      action: () => copyToClipboard('Instagram Stories')
    },
    {
      name: 'TikTok',
      icon: () => <span className="font-bold text-sm">TT</span>,
      color: 'from-black to-gray-800',
      action: () => copyToClipboard('TikTok')
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'from-blue-600 to-blue-700',
      action: () => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank')
    },
    {
      name: 'Threads',
      icon: () => <span className="font-bold text-sm">@</span>,
      color: 'from-gray-900 to-black',
      action: () => copyToClipboard('Threads')
    },
    {
      name: 'X (Twitter)',
      icon: () => <span className="font-bold text-sm">𝕏</span>,
      color: 'from-gray-800 to-black',
      action: () => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank')
    },
    {
      name: 'YouTube',
      icon: Youtube,
      color: 'from-red-600 to-red-700',
      action: () => copyToClipboard('YouTube Community Post')
    }
  ];

  const copyToClipboard = async (platform) => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
      toast({
        title: "Copied to Clipboard!",
        description: `Share text copied for ${platform}. Paste it in your ${platform} post!`,
      });
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Please copy the link manually.",
        variant: "destructive"
      });
    }
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link Copied!",
        description: "Wishlist link copied to clipboard.",
      });
    } catch (err) {
      toast({
        title: "Copy Failed",
        description: "Please copy the link manually.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className={`w-full max-w-md backdrop-blur-xl border shadow-2xl ${
        isDarkMode 
          ? 'bg-slate-900/80 border-white/20' 
          : 'bg-white/80 border-blue-200/40'
      }`}>
        <CardContent className="p-6">
          <div className="text-center mb-6">
            <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
              isDarkMode 
                ? 'bg-gradient-to-br from-blue-500 to-purple-600' 
                : 'bg-gradient-to-br from-blue-500 to-indigo-600'
            }`}>
              <Share2 className="h-8 w-8 text-white" />
            </div>
            <h2 className={`text-xl font-light mb-2 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Share Your Wishlist
            </h2>
            <p className={`text-sm font-light ${
              isDarkMode ? 'text-gray-400' : 'text-slate-600'
            }`}>
              "{wishlist.title}"
            </p>
          </div>

          {/* Social Media Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {socialPlatforms.map((platform) => (
              <Button
                key={platform.name}
                onClick={platform.action}
                className={`flex items-center gap-2 p-3 rounded-lg font-light text-white border-0 transition-all duration-300 transform hover:scale-105 bg-gradient-to-r ${platform.color}`}
              >
                <platform.icon className="h-4 w-4" />
                <span className="text-xs">{platform.name}</span>
              </Button>
            ))}
          </div>

          {/* Copy Link */}
          <div className={`p-4 rounded-lg backdrop-blur-lg border mb-4 ${
            isDarkMode 
              ? 'bg-white/10 border-white/20' 
              : 'bg-white/60 border-blue-200/50'
          }`}>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <p className={`text-xs font-light mb-1 ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  Direct Link
                </p>
                <p className={`text-sm font-mono truncate ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {shareUrl}
                </p>
              </div>
              <Button
                size="sm"
                onClick={copyLink}
                className={`rounded-full font-light border-0 shadow-lg transition-all duration-500 transform hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                }`}
              >
                <Copy className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Close Button */}
          <Button
            onClick={onClose}
            variant="outline"
            className={`w-full rounded-full font-light backdrop-blur-lg ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            Close
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default SocialShare;