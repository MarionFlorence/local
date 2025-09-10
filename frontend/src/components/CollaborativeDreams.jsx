import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  Plus, 
  Users, 
  Share2, 
  Heart, 
  UserPlus, 
  Mail, 
  Crown, 
  Star,
  Sparkles,
  CheckCircle,
  Calendar,
  DollarSign
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { useCosmicSounds } from './SoundSystem';
import ImageUpload from './ImageUpload';

const CollaborativeDreams = ({ onBack }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { theme, isDarkMode } = useTheme();
  const { user } = useAuth();
  const { playClick, playSuccess, playTransition } = useCosmicSounds();
  
  const [collaborativeDreams, setCollaborativeDreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [selectedDream, setSelectedDream] = useState(null);
  
  // Create dream form state
  const [createForm, setCreateForm] = useState({
    title: '',
    description: '',
    category: 'dreams',
    isPublic: true,
    items: []
  });
  
  // New item form state
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    priority: 'medium'
  });
  
  // Invite form state
  const [inviteForm, setInviteForm] = useState({
    email: '',
    username: '',
    message: ''
  });
  
  // Contribute form state
  const [contributeForm, setContributeForm] = useState({
    amount: '',
    message: ''
  });

  useEffect(() => {
    fetchCollaborativeDreams();
  }, []);

  const fetchCollaborativeDreams = async () => {
    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${backendUrl}/api/collaborative-dreams?userId=${user?.id || 'demo-user'}`);
      if (response.ok) {
        const dreams = await response.json();
        setCollaborativeDreams(dreams);
      }
    } catch (error) {
      console.error('Error fetching collaborative dreams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDream = async () => {
    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL;
      const dreamData = {
        ...createForm,
        creatorUserId: user?.id || 'demo-user',
        creatorUsername: user?.name || 'Demo User',
        items: createForm.items.map(item => ({
          ...item,
          price: parseFloat(item.price)
        }))
      };
      
      const response = await fetch(`${backendUrl}/api/collaborative-dreams`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dreamData)
      });
      
      if (response.ok) {
        playSuccess(); // Success sound
        setShowCreateModal(false);
        setCreateForm({ title: '', description: '', category: 'dreams', isPublic: true, items: [] });
        fetchCollaborativeDreams();
      }
    } catch (error) {
      console.error('Error creating collaborative dream:', error);
    }
  };

  const handleInviteUser = async () => {
    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL;
      const invitationData = {
        dreamId: selectedDream.id,
        inviterUserId: user?.id || 'demo-user',
        inviterUsername: user?.name || 'Demo User',
        inviteeEmail: inviteForm.email,
        inviteeUsername: inviteForm.username,
        message: inviteForm.message
      };
      
      const response = await fetch(`${backendUrl}/api/collaborative-dreams/${selectedDream.id}/invite`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(invitationData)
      });
      
      if (response.ok) {
        setShowInviteModal(false);
        setInviteForm({ email: '', username: '', message: '' });
      }
    } catch (error) {
      console.error('Error sending invitation:', error);
    }
  };

  const handleContribute = async () => {
    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL;
      const contributionData = {
        dreamId: selectedDream.id,
        userId: user?.id || 'demo-user',
        username: user?.name || 'Demo User',
        amount: parseFloat(contributeForm.amount),
        message: contributeForm.message
      };
      
      const response = await fetch(`${backendUrl}/api/collaborative-dreams/${selectedDream.id}/contribute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contributionData)
      });
      
      if (response.ok) {
        setShowContributeModal(false);
        setContributeForm({ amount: '', message: '' });
        fetchCollaborativeDreams();
      }
    } catch (error) {
      console.error('Error making contribution:', error);
    }
  };

  const addItemToCreate = () => {
    if (newItem.name && newItem.price) {
      setCreateForm(prev => ({
        ...prev,
        items: [...prev.items, { ...newItem, price: parseFloat(newItem.price) }]
      }));
      setNewItem({ name: '', description: '', price: '', image: '', priority: 'medium' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-pink-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading collaborative dreams...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden transition-all duration-1000">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full border border-pink-300/30 animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 rounded-full border border-purple-400/35 animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-pink-300/40 to-purple-400/40 blur-3xl animate-pulse delay-3000"></div>
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-light mb-3 transition-all duration-500 text-black">
                Collaborative Dreams
              </h1>
              <p className="text-lg font-light text-black/70">
                Create shared dreams and invite others to make them come true together
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                onClick={onBack}
                variant="ghost"
                className="gap-2 backdrop-blur-lg rounded-full text-black/70 hover:text-black hover:bg-black/10"
                onMouseEnter={() => playClick()}
              >
                ← Back to Dashboard
              </Button>
              
              <Button 
                onClick={() => {
                  playClick();
                  setShowCreateModal(true);
                }}
                className="gap-3 px-6 py-3 rounded-full font-medium shadow-xl hover:shadow-2xl border-0 transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white"
              >
                <Plus className="h-5 w-5" />
                Create Collaborative Dream
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="backdrop-blur-lg border border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">Total Dreams</p>
                    <p className="text-3xl font-light mt-1 text-black">{collaborativeDreams.length}</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-pink-400 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Users className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-lg border border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">Total Contributed</p>
                    <p className="text-3xl font-light mt-1 text-black">
                      ${collaborativeDreams.reduce((sum, dream) => sum + (dream.contributedValue || 0), 0).toLocaleString()}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <DollarSign className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-lg border border-white/20 transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">Active Collaborators</p>
                    <p className="text-3xl font-light mt-1 text-black">
                      {collaborativeDreams.reduce((sum, dream) => sum + (dream.participants?.length || 0), 0)}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Crown className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Collaborative Dreams List */}
          {collaborativeDreams.length === 0 ? (
            <Card className="backdrop-blur-lg border border-white/20 shadow-xl bg-white/20">
              <CardContent className="p-16 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-500 to-purple-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-light mb-3 text-black">No Collaborative Dreams Yet</h3>
                <p className="text-lg font-light mb-8 text-black/70">
                  Create your first collaborative dream and invite friends to join!
                </p>
                <Button 
                  onClick={() => setShowCreateModal(true)}
                  className="rounded-full px-8 py-3 font-light shadow-xl border-0 transition-all duration-500 transform hover:scale-105 bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white"
                >
                  Create First Collaborative Dream
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-8">
              {collaborativeDreams.map((dream) => {
                const progress = dream.totalValue > 0 ? (dream.contributedValue / dream.totalValue) * 100 : 0;
                const isCreator = dream.creatorUserId === (user?.id || 'demo-user');
                
                return (
                  <Card key={dream.id} className="backdrop-blur-lg border border-white/20 shadow-xl transition-all duration-500 hover:shadow-2xl bg-white/20">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-3">
                            <CardTitle className="text-xl font-light text-black">{dream.title}</CardTitle>
                            {isCreator && (
                              <Badge className="text-xs font-light bg-gradient-to-r from-purple-500 to-pink-600 text-white">
                                <Crown className="h-3 w-3 mr-1" />
                                Creator
                              </Badge>
                            )}
                            <Badge className="text-xs font-light bg-white/50 text-slate-600 border-blue-200/50">
                              {dream.participants?.length || 0} collaborators
                            </Badge>
                          </div>
                          <p className="text-sm font-light text-black/70">{dream.description}</p>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => {
                              setSelectedDream(dream);
                              setShowContributeModal(true);
                            }}
                            size="sm"
                            className="gap-2 backdrop-blur-lg rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white border-0 shadow-lg"
                          >
                            <Heart className="h-4 w-4" />
                            Contribute
                          </Button>
                          
                          {isCreator && (
                            <Button
                              onClick={() => {
                                setSelectedDream(dream);
                                setShowInviteModal(true);
                              }}
                              size="sm"
                              variant="outline"
                              className="gap-2 backdrop-blur-lg rounded-full text-slate-600 hover:text-slate-900 hover:bg-white/50 border-blue-200/40"
                            >
                              <UserPlus className="h-4 w-4" />
                              Invite
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-6">
                      {/* Progress Overview */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-light text-black/70">Overall Progress</span>
                          <span className="font-light text-black">
                            ${dream.contributedValue || 0} / ${dream.totalValue || 0}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <p className="text-xs font-light text-black/60">{Math.round(progress)}% funded</p>
                      </div>

                      {/* Items Preview */}
                      {dream.items && dream.items.length > 0 && (
                        <div className="space-y-3">
                          <h4 className="text-sm font-light text-black/70">Items ({dream.items.length})</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {dream.items.slice(0, 2).map((item) => (
                              <Card key={item.id} className="backdrop-blur-lg border border-white/30 bg-white/30">
                                <CardContent className="p-4">
                                  <div className="flex items-start gap-3">
                                    <img 
                                      src={item.image || 'https://via.placeholder.com/48'} 
                                      alt={item.name}
                                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h5 className="text-sm font-light truncate text-black">{item.name}</h5>
                                      <p className="text-xs font-light text-black/70">${item.price}</p>
                                      <div className="mt-2">
                                        <Progress value={(item.contributedAmount / item.price) * 100} className="h-1" />
                                        <p className="text-xs mt-1 font-light text-black/60">
                                          ${item.contributedAmount || 0} contributed
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                </CardContent>
                              </Card>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Participants */}
                      {dream.participants && dream.participants.length > 0 && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                              {dream.participants.slice(0, 4).map((participant, index) => (
                                <img
                                  key={index}
                                  src={participant.avatar}
                                  alt={participant.username}
                                  className="w-8 h-8 rounded-full border-2 border-white/50"
                                />
                              ))}
                            </div>
                            <span className="text-xs font-light text-black/70">
                              {dream.participants.length} {dream.participants.length === 1 ? 'participant' : 'participants'}
                            </span>
                          </div>
                          
                          <Button
                            variant="ghost"
                            size="sm"
                            className="backdrop-blur-lg rounded-full text-black/70 hover:text-black hover:bg-white/50 border border-blue-200/40"
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 md:p-4 z-[9999] overflow-y-auto">
          <Card className="w-full max-w-2xl backdrop-blur-xl border shadow-2xl rounded-3xl bg-white/90 border-blue-200/40 max-h-[95vh] overflow-y-auto my-4">
            <CardHeader className="text-center sticky top-0 bg-white/95 backdrop-blur-lg rounded-t-3xl border-b border-gray-200/50">
              <CardTitle className="text-xl md:text-2xl font-light text-black">Створити спільну мрію</CardTitle>
              <p className="text-sm md:text-base text-slate-600">Запросіть інших допомогти здійснити вашу мрію</p>
            </CardHeader>
            <CardContent className="space-y-4 md:space-y-6 p-4 md:p-6">
              <div className="space-y-3 md:space-y-4">
                <Input
                  placeholder="Назва мрії..."
                  value={createForm.title}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, title: e.target.value }))}
                  className="backdrop-blur-lg bg-white/60 border-blue-200/50 text-base touch-manipulation"
                />
                <Textarea
                  placeholder="Опис мрії..."
                  value={createForm.description}
                  onChange={(e) => setCreateForm(prev => ({ ...prev, description: e.target.value }))}
                  className="backdrop-blur-lg bg-white/60 border-blue-200/50 min-h-[80px] touch-manipulation resize-none"
                />

                {/* Add Items Section */}
                <div className="space-y-3">
                  <h4 className="font-medium text-slate-900 text-base md:text-lg">Додати елементи до мрії</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <Input
                      placeholder="Назва елемента..."
                      value={newItem.name}
                      onChange={(e) => setNewItem(prev => ({ ...prev, name: e.target.value }))}
                      className="backdrop-blur-lg bg-white/60 border-blue-200/50 text-base touch-manipulation"
                    />
                    <Input
                      placeholder="Ціна (грн)..."
                      type="number"
                      inputMode="numeric"
                      value={newItem.price}
                      onChange={(e) => setNewItem(prev => ({ ...prev, price: e.target.value }))}
                      className="backdrop-blur-lg bg-white/60 border-blue-200/50 text-base touch-manipulation"
                    />
                  </div>
                  <Input
                    placeholder="Опис елемента..."
                    value={newItem.description}
                    onChange={(e) => setNewItem(prev => ({ ...prev, description: e.target.value }))}
                    className="backdrop-blur-lg bg-white/60 border-blue-200/50 text-base touch-manipulation"
                  />
                  
                  {/* Image Upload Component */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700 block">Фото елемента</label>
                    <ImageUpload
                      currentImage={newItem.image}
                      onImageUpload={(imageUrl) => setNewItem(prev => ({ ...prev, image: imageUrl }))}
                      placeholder="Додати фото елемента мрії"
                    />
                  </div>
                  
                  <Button
                    onClick={addItemToCreate}
                    variant="outline"
                    size="sm"
                    className="w-full bg-white/60 border-blue-200/50 h-12 touch-manipulation text-base font-medium"
                  >
                    <Plus className="h-5 w-5 mr-2" />
                    Додати елемент
                  </Button>

                  {/* Items List */}
                  {createForm.items.length > 0 && (
                    <div className="space-y-2">
                      <h5 className="text-sm font-medium text-slate-700">Items ({createForm.items.length})</h5>
                      {createForm.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center p-2 bg-white/50 rounded">
                          <span className="text-sm">{item.name} - ${item.price}</span>
                          <Button
                            onClick={() => setCreateForm(prev => ({
                              ...prev,
                              items: prev.items.filter((_, i) => i !== index)
                            }))}
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-700"
                          >
                            Remove
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t border-gray-200/50 sticky bottom-0 bg-white/95 backdrop-blur-lg -mx-4 md:-mx-6 px-4 md:px-6 pb-4">
                <Button
                  onClick={() => setShowCreateModal(false)}
                  variant="outline"
                  className="rounded-full px-6 py-3 h-12 bg-white/60 border-blue-200/50 touch-manipulation text-base font-medium"
                >
                  Скасувати
                </Button>
                <Button
                  onClick={handleCreateDream}
                  disabled={!createForm.title || !createForm.description}
                  className="rounded-full px-6 py-3 h-12 bg-gradient-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white border-0 touch-manipulation text-base font-medium shadow-lg disabled:opacity-50"
                >
                  Створити мрію
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
          <Card className="w-full max-w-md backdrop-blur-xl border shadow-2xl rounded-3xl bg-white/90 border-blue-200/40">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-light text-black">Invite Collaborator</CardTitle>
              <p className="text-slate-600">Invite someone to join "{selectedDream?.title}"</p>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <Input
                placeholder="Email address..."
                type="email"
                value={inviteForm.email}
                onChange={(e) => setInviteForm(prev => ({ ...prev, email: e.target.value }))}
                className="backdrop-blur-lg bg-white/60 border-blue-200/50"
              />
              <Input
                placeholder="Username (optional)..."
                value={inviteForm.username}
                onChange={(e) => setInviteForm(prev => ({ ...prev, username: e.target.value }))}
                className="backdrop-blur-lg bg-white/60 border-blue-200/50"
              />
              <Textarea
                placeholder="Personal message (optional)..."
                value={inviteForm.message}
                onChange={(e) => setInviteForm(prev => ({ ...prev, message: e.target.value }))}
                className="backdrop-blur-lg bg-white/60 border-blue-200/50"
              />

              <div className="flex justify-end gap-3">
                <Button
                  onClick={() => setShowInviteModal(false)}
                  variant="outline"
                  className="rounded-full px-6 bg-white/60 border-blue-200/50"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleInviteUser}
                  disabled={!inviteForm.email}
                  className="rounded-full px-6 bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white border-0"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Send Invite
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Contribute Modal */}
      {showContributeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
          <Card className="w-full max-w-md backdrop-blur-xl border shadow-2xl rounded-3xl bg-white/90 border-blue-200/40">
            <CardHeader className="text-center">
              <CardTitle className="text-xl font-light text-black">Contribute to Dream</CardTitle>
              <p className="text-slate-600">Add to the shared pool for "{selectedDream?.title}"</p>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="text-center p-4 bg-white/50 rounded-xl">
                <p className="text-sm text-slate-600">Current Progress</p>
                <p className="text-2xl font-light text-black">
                  ${selectedDream?.contributedValue || 0} / ${selectedDream?.totalValue || 0}
                </p>
                <Progress 
                  value={selectedDream?.totalValue > 0 ? (selectedDream.contributedValue / selectedDream.totalValue) * 100 : 0} 
                  className="h-2 mt-2" 
                />
              </div>

              <Input
                placeholder="Contribution amount..."
                type="number"
                min="1"
                value={contributeForm.amount}
                onChange={(e) => setContributeForm(prev => ({ ...prev, amount: e.target.value }))}
                className="backdrop-blur-lg bg-white/60 border-blue-200/50"
              />
              <Textarea
                placeholder="Message for contributors (optional)..."
                value={contributeForm.message}
                onChange={(e) => setContributeForm(prev => ({ ...prev, message: e.target.value }))}
                className="backdrop-blur-lg bg-white/60 border-blue-200/50"
              />

              <div className="flex justify-end gap-3">
                <Button
                  onClick={() => setShowContributeModal(false)}
                  variant="outline"
                  className="rounded-full px-6 bg-white/60 border-blue-200/50"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleContribute}
                  disabled={!contributeForm.amount || parseFloat(contributeForm.amount) <= 0}
                  className="rounded-full px-6 bg-gradient-to-r from-emerald-400 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white border-0"
                >
                  <Heart className="h-4 w-4 mr-2" />
                  Contribute ${contributeForm.amount}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CollaborativeDreams;