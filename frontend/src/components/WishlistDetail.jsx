import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { 
  ArrowLeft, 
  Share2, 
  DollarSign, 
  Users, 
  Calendar,
  Plus,
  Edit,
  Trash2,
  ExternalLink,
  Heart,
  Gift,
  CreditCard,
  Sparkles,
  CheckCircle
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { mockCategories } from '../data/mockData';
import { useToast } from '../hooks/use-toast';
import { useTheme } from '../contexts/ThemeContext';
import PaymentModal from './PaymentModal';

const WishlistDetail = ({ wishlist, onBack, onEdit }) => {
  const { language } = useLanguage();
  const { t } = useTranslation(language);
  const { toast } = useToast();
  const { isDarkMode } = useTheme();
  
  const [showAddItem, setShowAddItem] = useState(false);
  const [showContribute, setShowContribute] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [wishlistData, setWishlistData] = useState(wishlist);
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: '',
    priority: 'medium'
  });
  const [contributionAmount, setContributionAmount] = useState('');

  const category = mockCategories.find(c => c.id === wishlistData.category);
  const progress = (wishlistData.contributedValue / wishlistData.totalValue) * 100;

  const handleMakeWishComeTrue = (item) => {
    setSelectedItem(item);
    setShowPaymentModal(true);
  };

  const handlePaymentSuccess = (itemId, amount) => {
    // Update the wishlist data to reflect the payment
    setWishlistData(prev => ({
      ...prev,
      contributedValue: prev.contributedValue + amount,
      items: prev.items.map(item => 
        item.id === itemId 
          ? { ...item, contributedAmount: item.price, purchased: true }
          : item
      )
    }));
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.price) {
      toast({
        title: t('error'),
        description: 'Please fill in required fields',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: t('success'),
      description: 'Item added successfully!',
    });
    
    setNewItem({ name: '', description: '', price: '', priority: 'medium' });
    setShowAddItem(false);
  };

  const handleContribute = (itemId) => {
    if (!contributionAmount || parseFloat(contributionAmount) <= 0) {
      toast({
        title: t('error'),
        description: 'Please enter a valid amount',
        variant: 'destructive'
      });
      return;
    }

    toast({
      title: t('success'),
      description: `Thank you for contributing $${contributionAmount}!`,
    });
    
    setContributionAmount('');
    setShowContribute(null);
  };

  const shareWishlist = () => {
    const shareUrl = `${window.location.origin}/wishlist/${wishlistData.id}`;
    navigator.clipboard.writeText(shareUrl);
    toast({
      title: t('success'),
      description: 'Wishlist link copied to clipboard!',
    });
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-all duration-700 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' 
        : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20'
    }`}>
      
      {/* Ultra-subtle background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {isDarkMode ? (
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-40 w-96 h-96 bg-gradient-to-br from-emerald-400/15 to-cyan-600/20 rounded-full blur-3xl"></div>
          </>
        ) : (
          <>
            <div className="absolute -top-40 -right-40 w-80 h-80 bg-slate-100/20 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-100/15 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-40 right-1/3 w-64 h-64 bg-indigo-100/10 rounded-full blur-3xl"></div>
          </>
        )}
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              onClick={onBack}
              className={`gap-2 ${
                isDarkMode 
                  ? 'text-gray-300 hover:text-white hover:bg-white/10' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>

          {/* Wishlist Info */}
          <Card className={`${
            isDarkMode 
              ? 'bg-white/5 backdrop-blur-sm border-white/10' 
              : 'bg-white/70 backdrop-blur-sm border-slate-200/20'
          }`}>
            <CardHeader>
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <CardTitle className={`text-2xl md:text-3xl font-light ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {wishlistData.title}
                    </CardTitle>
                    {category && (
                      <Badge 
                        className={`text-sm ${
                          isDarkMode 
                            ? 'bg-white/10 text-gray-300 border-white/20' 
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {category.icon} {category.name}
                      </Badge>
                    )}
                    {wishlistData.isPublic && (
                      <Badge className={`${
                        isDarkMode 
                          ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                          : 'bg-green-100 text-green-700 border-green-200'
                      }`}>
                        Public
                      </Badge>
                    )}
                  </div>
                  <p className={`text-lg font-light ${
                    isDarkMode ? 'text-gray-300' : 'text-slate-600'
                  }`}>
                    {wishlistData.description}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    onClick={shareWishlist}
                    className={`gap-2 ${
                      isDarkMode 
                        ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white' 
                        : 'bg-white/50 border-slate-200/50 text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
                    }`}
                  >
                    <Share2 className="h-4 w-4" />
                    {t('share')}
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={onEdit}
                    className={`gap-2 ${
                      isDarkMode 
                        ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white' 
                        : 'bg-white/50 border-slate-200/50 text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
                    }`}
                  >
                    <Edit className="h-4 w-4" />
                    {t('edit')}
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              {/* Progress Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className={`${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-green-500/10 to-emerald-600/10 border-green-500/20' 
                    : 'bg-gradient-to-br from-green-50 to-emerald-100 border-green-200/50'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                        <DollarSign className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className={`text-sm ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          Total Goal
                        </p>
                        <p className={`text-xl font-bold ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          ${wishlistData.totalValue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className={`${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-blue-500/10 to-cyan-600/10 border-blue-500/20' 
                    : 'bg-gradient-to-br from-blue-50 to-cyan-100 border-blue-200/50'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg flex items-center justify-center">
                        <Heart className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className={`text-sm ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          Contributed
                        </p>
                        <p className={`text-xl font-bold ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          ${wishlistData.contributedValue.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className={`${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-purple-500/10 to-pink-600/10 border-purple-500/20' 
                    : 'bg-gradient-to-br from-purple-50 to-pink-100 border-purple-200/50'
                }`}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                        <Users className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className={`text-sm ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          Contributors
                        </p>
                        <p className={`text-xl font-bold ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          {wishlistData.contributors.length}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Overall Progress */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className={`text-lg font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Overall Progress
                  </h3>
                  <span className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    {Math.round(progress)}% Complete
                  </span>
                </div>
                <Progress value={progress} className="h-3" />
                <p className={`text-sm ${
                  isDarkMode ? 'text-gray-400' : 'text-slate-600'
                }`}>
                  ${(wishlistData.totalValue - wishlistData.contributedValue).toLocaleString()} remaining to reach your goal
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Items Section */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className={`text-2xl font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Wishlist Items
              </h2>
              <Button 
                onClick={() => setShowAddItem(true)}
                className={`gap-2 rounded-full font-light ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' 
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                } text-white border-0`}
              >
                <Plus className="h-4 w-4" />
                {t('addItem')}
              </Button>
            </div>

            {/* Add Item Form */}
            {showAddItem && (
              <Card className={`${
                isDarkMode 
                  ? 'bg-white/5 backdrop-blur-sm border-white/10' 
                  : 'bg-white/70 backdrop-blur-sm border-slate-200/20'
              }`}>
                <CardHeader>
                  <CardTitle className={`font-light ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Add New Item
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className={`${
                        isDarkMode ? 'text-gray-300' : 'text-slate-600'
                      }`}>
                        {t('itemName')}
                      </Label>
                      <Input
                        placeholder="e.g., iPhone 15 Pro"
                        value={newItem.name}
                        onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                        className={`${
                          isDarkMode 
                            ? 'bg-white/5 border-white/10 text-white' 
                            : 'bg-white/50 border-slate-200/50 text-slate-900'
                        }`}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className={`${
                        isDarkMode ? 'text-gray-300' : 'text-slate-600'
                      }`}>
                        {t('itemPrice')}
                      </Label>
                      <Input
                        type="number"
                        placeholder="999"
                        value={newItem.price}
                        onChange={(e) => setNewItem({...newItem, price: e.target.value})}
                        className={`${
                          isDarkMode 
                            ? 'bg-white/5 border-white/10 text-white' 
                            : 'bg-white/50 border-slate-200/50 text-slate-900'
                        }`}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label className={`${
                      isDarkMode ? 'text-gray-300' : 'text-slate-600'
                    }`}>
                      {t('itemDescription')}
                    </Label>
                    <Textarea
                      placeholder="Describe the item and why you want it..."
                      value={newItem.description}
                      onChange={(e) => setNewItem({...newItem, description: e.target.value})}
                      className={`${
                        isDarkMode 
                          ? 'bg-white/5 border-white/10 text-white' 
                          : 'bg-white/50 border-slate-200/50 text-slate-900'
                      }`}
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleAddItem}
                      className={`${
                        isDarkMode 
                          ? 'bg-white text-slate-900 hover:bg-gray-100' 
                          : 'bg-slate-900 text-white hover:bg-slate-800'
                      }`}
                    >
                      {t('save')}
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => setShowAddItem(false)}
                      className={`${
                        isDarkMode 
                          ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10' 
                          : 'bg-white/50 border-slate-200/50 text-slate-600 hover:bg-slate-100/50'
                      }`}
                    >
                      {t('cancel')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Items Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {wishlistData.items.map((item) => {
                const itemProgress = (item.contributedAmount / item.price) * 100;
                const remainingAmount = item.price - item.contributedAmount;
                
                return (
                  <Card 
                    key={item.id} 
                    className={`${
                      isDarkMode 
                        ? 'bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10' 
                        : 'bg-white/70 backdrop-blur-sm border-slate-200/20 hover:bg-white/80'
                    } hover:shadow-lg transition-all duration-300`}
                  >
                    <CardHeader className="pb-3">
                      <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-4 overflow-hidden">
                        <img 
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-start justify-between">
                          <CardTitle className={`text-lg font-light ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            {item.name}
                          </CardTitle>
                          <Badge 
                            className={`text-xs ${
                              item.priority === 'high' 
                                ? isDarkMode 
                                  ? 'bg-red-500/20 text-red-300 border-red-500/30' 
                                  : 'bg-red-100 text-red-700 border-red-200'
                                : item.priority === 'medium' 
                                  ? isDarkMode 
                                    ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' 
                                    : 'bg-yellow-100 text-yellow-700 border-yellow-200'
                                  : isDarkMode 
                                    ? 'bg-gray-500/20 text-gray-300 border-gray-500/30' 
                                    : 'bg-gray-100 text-gray-700 border-gray-200'
                            }`}
                          >
                            {item.priority}
                          </Badge>
                        </div>
                        <p className={`text-sm ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          {item.description}
                        </p>
                        <p className={`text-lg font-medium ${
                          isDarkMode ? 'text-white' : 'text-slate-900'
                        }`}>
                          ${item.price.toLocaleString()}
                        </p>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className={`${
                            isDarkMode ? 'text-gray-400' : 'text-slate-600'
                          }`}>
                            Contributed
                          </span>
                          <span className={`font-medium ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            ${item.contributedAmount} / ${item.price}
                          </span>
                        </div>
                        <Progress value={itemProgress} className="h-2" />
                        <p className={`text-xs mt-1 ${
                          isDarkMode ? 'text-gray-500' : 'text-slate-500'
                        }`}>
                          {Math.round(itemProgress)}% funded
                        </p>
                      </div>
                      
                      {item.purchased ? (
                        <div className={`flex items-center justify-center gap-2 py-3 px-4 rounded-full ${
                          isDarkMode 
                            ? 'bg-green-500/20 border border-green-500/30' 
                            : 'bg-green-100 border border-green-200'
                        }`}>
                          <CheckCircle className={`h-4 w-4 ${
                            isDarkMode ? 'text-green-300' : 'text-green-600'
                          }`} />
                          <span className={`text-sm font-medium ${
                            isDarkMode ? 'text-green-300' : 'text-green-700'
                          }`}>
                            Wish Fulfilled! ✨
                          </span>
                        </div>
                      ) : (
                        <>
                          {showContribute === item.id ? (
                            <div className="space-y-3">
                              <div className="flex gap-2">
                                <Input
                                  type="number"
                                  placeholder="Amount"
                                  value={contributionAmount}
                                  onChange={(e) => setContributionAmount(e.target.value)}
                                  className={`${
                                    isDarkMode 
                                      ? 'bg-white/5 border-white/10 text-white' 
                                      : 'bg-white/50 border-slate-200/50 text-slate-900'
                                  }`}
                                />
                                <Button 
                                  onClick={() => handleContribute(item.id)}
                                  className={`gap-2 ${
                                    isDarkMode 
                                      ? 'bg-white text-slate-900 hover:bg-gray-100' 
                                      : 'bg-slate-900 text-white hover:bg-slate-800'
                                  }`}
                                >
                                  <Gift className="h-4 w-4" />
                                  Contribute
                                </Button>
                              </div>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setShowContribute(null)}
                                className={`${
                                  isDarkMode 
                                    ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10' 
                                    : 'bg-white/50 border-slate-200/50 text-slate-600 hover:bg-slate-100/50'
                                }`}
                              >
                                Cancel
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-2">
                              {remainingAmount > 0 && (
                                <Button 
                                  onClick={() => handleMakeWishComeTrue(item)}
                                  className={`flex-1 gap-2 rounded-full font-light ${
                                    isDarkMode 
                                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600' 
                                      : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                                  } text-white border-0`}
                                >
                                  <Sparkles className="h-4 w-4" />
                                  Make Wish Come True (${remainingAmount})
                                </Button>
                              )}
                              <Button 
                                onClick={() => setShowContribute(item.id)}
                                variant="outline"
                                className={`gap-2 ${
                                  isDarkMode 
                                    ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white' 
                                    : 'bg-white/50 border-slate-200/50 text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
                                }`}
                              >
                                <CreditCard className="h-4 w-4" />
                                {t('contribute')}
                              </Button>
                            </div>
                          )}
                        </>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Contributors Section */}
          <Card className={`${
            isDarkMode 
              ? 'bg-white/5 backdrop-blur-sm border-white/10' 
              : 'bg-white/70 backdrop-blur-sm border-slate-200/20'
          }`}>
            <CardHeader>
              <CardTitle className={`font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Recent Contributors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {wishlistData.contributors.map((contributor, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center gap-4 p-4 rounded-lg ${
                      isDarkMode 
                        ? 'bg-white/5' 
                        : 'bg-white/50'
                    }`}
                  >
                    <img 
                      src={contributor.avatar}
                      alt={contributor.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <p className={`font-medium ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {contributor.name}
                      </p>
                      <p className={`text-sm ${
                        isDarkMode ? 'text-gray-400' : 'text-slate-600'
                      }`}>
                        Contributed ${contributor.amount}
                      </p>
                    </div>
                    <Badge className={`${
                      isDarkMode 
                        ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                        : 'bg-green-100 text-green-700 border-green-200'
                    }`}>
                      ${contributor.amount}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        item={selectedItem}
        wishlistTitle={wishlistData.title}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default WishlistDetail;