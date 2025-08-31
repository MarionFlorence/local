import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  MessageCircle, 
  Send, 
  Users, 
  Clock,
  Heart,
  Gift,
  Sparkles
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';

const Chat = () => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { isDarkMode } = useTheme();
  const [newMessage, setNewMessage] = useState('');

  // Mock chat data
  const conversations = [
    {
      id: 1,
      name: 'MacBook Pro Contributors',
      lastMessage: 'Sarah: Thanks for contributing! 🎉',
      time: '2m ago',
      unread: 3,
      avatar: '💻',
      participants: 5
    },
    {
      id: 2,
      name: 'Art Supplies Dream Team',
      lastMessage: 'Alex: Almost there! Just $40 more!',
      time: '1h ago',
      unread: 1,
      avatar: '🎨',
      participants: 3
    },
    {
      id: 3,
      name: 'Travel Fund Discussion',
      lastMessage: 'Maria: When are you planning to go?',
      time: '3h ago',
      unread: 0,
      avatar: '✈️',
      participants: 8
    }
  ];

  const currentChat = {
    id: 1,
    name: 'MacBook Pro Contributors',
    participants: 5,
    messages: [
      {
        id: 1,
        sender: 'Sarah Johnson',
        message: 'Just contributed $50! Hope this helps with your creative work! 🎨',
        time: '10:30 AM',
        isMe: false,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
      },
      {
        id: 2,
        sender: 'You',
        message: 'Thank you so much Sarah! This really means a lot to me ❤️',
        time: '10:32 AM',
        isMe: true
      },
      {
        id: 3,
        sender: 'Alex Chen',
        message: 'I\'m planning to contribute next week when I get paid. Keep going! 💪',
        time: '10:45 AM',
        isMe: false,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
      },
      {
        id: 4,
        sender: 'Sarah Johnson',
        message: 'We\'re almost at 90%! So exciting! 🚀',
        time: '11:15 AM',
        isMe: false,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
      }
    ]
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message logic here
      setNewMessage('');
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
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-[calc(100vh-8rem)]">
            
            {/* Chat List */}
            <div className="lg:col-span-1">
              <Card className={`h-full backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                <CardHeader>
                  <CardTitle className={`font-light flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <MessageCircle className="h-5 w-5" />
                    Dream Conversations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 overflow-y-auto">
                  {conversations.map((conversation) => (
                    <div 
                      key={conversation.id}
                      className={`p-4 rounded-lg cursor-pointer transition-all duration-300 hover:scale-[1.02] backdrop-blur-lg ${
                        conversation.id === currentChat.id
                          ? isDarkMode
                            ? 'bg-white/20 border border-white/30'
                            : 'bg-white/70 border border-blue-200/50'
                          : isDarkMode
                            ? 'bg-white/10 hover:bg-white/15'
                            : 'bg-white/60 hover:bg-white/70'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{conversation.avatar}</div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className={`font-medium text-sm ${
                              isDarkMode ? 'text-white' : 'text-slate-900'
                            }`}>
                              {conversation.name}
                            </h3>
                            <div className="flex items-center gap-2">
                              <span className={`text-xs ${
                                isDarkMode ? 'text-gray-400' : 'text-slate-500'
                              }`}>
                                {conversation.time}
                              </span>
                              {conversation.unread > 0 && (
                                <Badge className="w-5 h-5 p-0 text-xs bg-red-500 text-white flex items-center justify-center">
                                  {conversation.unread}
                                </Badge>
                              )}
                            </div>
                          </div>
                          <p className={`text-xs truncate ${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            {conversation.lastMessage}
                          </p>
                          <div className={`flex items-center gap-1 mt-2 text-xs ${
                            isDarkMode ? 'text-gray-500' : 'text-slate-500'
                          }`}>
                            <Users className="h-3 w-3" />
                            {conversation.participants} participants
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Chat Messages */}
            <div className="lg:col-span-2">
              <Card className={`h-full flex flex-col backdrop-blur-lg border shadow-xl ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20' 
                  : 'bg-white/40 border-blue-200/40'
              }`}>
                {/* Chat Header */}
                <CardHeader className={`border-b ${
                  isDarkMode ? 'border-white/20' : 'border-blue-200/30'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">💻</div>
                    <div>
                      <CardTitle className={`font-light ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {currentChat.name}
                      </CardTitle>
                      <p className={`text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                      }`}>
                        {currentChat.participants} participants
                      </p>
                    </div>
                  </div>
                </CardHeader>

                {/* Messages */}
                <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                  {currentChat.messages.map((message) => (
                    <div 
                      key={message.id}
                      className={`flex gap-3 ${message.isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      {!message.isMe && (
                        <img 
                          src={message.avatar} 
                          alt={message.sender}
                          className="w-8 h-8 rounded-full flex-shrink-0"
                        />
                      )}
                      <div className={`max-w-xs lg:max-w-md ${message.isMe ? 'order-1' : ''}`}>
                        <div className={`p-3 rounded-2xl backdrop-blur-lg ${
                          message.isMe
                            ? isDarkMode
                              ? 'bg-gradient-to-r from-purple-500 to-pink-600 text-white'
                              : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white'
                            : isDarkMode
                              ? 'bg-white/20 text-white'
                              : 'bg-white/70 text-slate-900'
                        }`}>
                          {!message.isMe && (
                            <p className={`text-xs font-medium mb-1 ${
                              isDarkMode ? 'text-gray-300' : 'text-slate-600'
                            }`}>
                              {message.sender}
                            </p>
                          )}
                          <p className="text-sm">{message.message}</p>
                        </div>
                        <p className={`text-xs mt-1 flex items-center gap-1 ${
                          message.isMe 
                            ? 'justify-end' 
                            : 'justify-start'
                        } ${isDarkMode ? 'text-gray-500' : 'text-slate-500'}`}>
                          <Clock className="h-3 w-3" />
                          {message.time}
                        </p>
                      </div>
                      {message.isMe && (
                        <div className="w-8 h-8 rounded-full flex-shrink-0 bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-sm font-bold">
                          You
                        </div>
                      )}
                    </div>
                  ))}
                </CardContent>

                {/* Message Input */}
                <div className={`p-4 border-t ${
                  isDarkMode ? 'border-white/20' : 'border-blue-200/30'
                }`}>
                  <div className="flex gap-3">
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className={`flex-1 backdrop-blur-lg ${
                        isDarkMode 
                          ? 'bg-white/10 border-white/20 text-white placeholder:text-gray-500' 
                          : 'bg-white/60 border-blue-200/50 text-slate-900'
                      }`}
                    />
                    <Button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className={`gap-2 rounded-full font-light border-0 shadow-lg transition-all duration-500 transform hover:scale-105 ${
                        isDarkMode 
                          ? 'bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white' 
                          : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white'
                      }`}
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;