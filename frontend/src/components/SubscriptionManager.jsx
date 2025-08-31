import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Crown,
  Sparkles,
  Check,
  X,
  CreditCard,
  Users,
  Gift,
  Star,
  Zap,
  Heart,
  Infinity,
  TrendingUp
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../hooks/use-toast';

const SubscriptionManager = ({ isOpen, onClose, currentPlan = 'free', onUpgrade }) => {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly, yearly

  if (!isOpen) return null;

  const plans = {
    free: {
      name: 'Dreamer',
      icon: Heart,
      price: 0,
      yearlyPrice: 0,
      color: 'from-gray-500 to-gray-600',
      description: 'Start your dream journey',
      features: [
        'View others\' dreams',
        'Basic contributions',
        '1 dream list only',
        'Community support'
      ],
      restrictions: [
        'Cannot create multiple dreams',
        'No priority support',
        'Limited customization'
      ]
    },
    magician: {
      name: 'Magician',
      icon: Sparkles,
      price: 4.99,
      yearlyPrice: 49.99,
      color: 'from-purple-500 to-pink-600',
      description: 'Make others\' dreams come true',
      popular: false,
      features: [
        'Everything in Dreamer',
        'Unlimited contributions',
        'Personal messages with donations',
        'Social profile integration',
        'Cosmic sound effects',
        'Priority contribution processing',
        'Exclusive magician badge'
      ],
      restrictions: [
        'Cannot create multiple dreams',
        'Limited dream customization'
      ]
    },
    pro: {
      name: 'Dream Creator Pro',
      icon: Crown,
      price: 14.99,
      yearlyPrice: 149.99,
      color: 'from-yellow-400 to-yellow-600',
      description: 'Create unlimited dreams',
      popular: true,
      features: [
        'Everything in Magician',
        'Unlimited dream lists',
        'Advanced customization',
        'Priority support',
        'Analytics dashboard',
        'Dream categories management',
        'Bulk dream imports',
        'Custom dream URLs',
        'Advanced privacy controls',
        'Dream collaboration features',
        'Export dream data',
        'Premium templates'
      ],
      restrictions: []
    }
  };

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId);
  };

  const handleUpgrade = async () => {
    if (selectedPlan === currentPlan) {
      toast({
        title: "Already Subscribed",
        description: `You're already on the ${plans[currentPlan].name} plan.`,
      });
      return;
    }

    // Simulate payment processing
    toast({
      title: "🌟 Upgrading Your Plan...",
      description: `Switching to ${plans[selectedPlan].name} plan`,
    });

    // In real implementation, integrate with payment processor
    setTimeout(() => {
      onUpgrade(selectedPlan);
      toast({
        title: "✨ Upgrade Successful!",
        description: `Welcome to ${plans[selectedPlan].name}! Your new features are now active.`,
        duration: 5000,
      });
      onClose();
    }, 2000);
  };

  const renderPlanCard = (planId, plan) => {
    const IconComponent = plan.icon;
    const isCurrentPlan = planId === currentPlan;
    const isSelected = planId === selectedPlan;
    const price = billingCycle === 'yearly' ? plan.yearlyPrice : plan.price;
    const monthlyPrice = billingCycle === 'yearly' ? (plan.yearlyPrice / 12) : plan.price;

    return (
      <Card 
        key={planId}
        className={`relative cursor-pointer transition-all duration-500 hover:scale-105 backdrop-blur-lg border-2 ${
          isSelected 
            ? isDarkMode
              ? 'bg-white/20 border-yellow-400 shadow-2xl shadow-yellow-400/20'
              : 'bg-white/80 border-yellow-400 shadow-2xl shadow-yellow-400/20'
            : isDarkMode 
              ? 'bg-white/10 border-white/20 hover:bg-white/15' 
              : 'bg-white/60 border-blue-200/40 hover:bg-white/70'
        }`}
        onClick={() => handleSelectPlan(planId)}
      >
        {plan.popular && (
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black px-4 py-1 font-medium">
              <Star className="h-3 w-3 mr-1" />
              Most Popular
            </Badge>
          </div>
        )}

        {isCurrentPlan && (
          <div className="absolute -top-3 right-4">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 font-medium">
              <Check className="h-3 w-3 mr-1" />
              Current
            </Badge>
          </div>
        )}

        <CardHeader className="text-center pb-4">
          <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 bg-gradient-to-br ${plan.color}`}>
            <IconComponent className="h-8 w-8 text-white" />
          </div>
          
          <CardTitle className={`text-2xl font-light ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            {plan.name}
          </CardTitle>
          
          <p className={`text-sm ${
            isDarkMode ? 'text-gray-400' : 'text-slate-600'
          }`}>
            {plan.description}
          </p>

          <div className="mt-4">
            {price === 0 ? (
              <div className={`text-3xl font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Free
              </div>
            ) : (
              <div>
                <div className={`text-3xl font-light ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  ${monthlyPrice.toFixed(2)}
                  <span className={`text-sm ${
                    isDarkMode ? 'text-gray-400' : 'text-slate-600'
                  }`}>
                    /month
                  </span>
                </div>
                {billingCycle === 'yearly' && (
                  <div className={`text-sm ${
                    isDarkMode ? 'text-green-400' : 'text-green-600'
                  }`}>
                    Save ${((plan.price * 12) - plan.yearlyPrice).toFixed(2)}/year
                  </div>
                )}
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Features */}
          <div className="space-y-2">
            {plan.features.map((feature, index) => (
              <div key={index} className="flex items-start gap-2">
                <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                  isDarkMode ? 'text-green-400' : 'text-green-600'
                }`} />
                <span className={`text-sm ${
                  isDarkMode ? 'text-gray-300' : 'text-slate-700'
                }`}>
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* Restrictions */}
          {plan.restrictions && plan.restrictions.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-white/20">
              {plan.restrictions.map((restriction, index) => (
                <div key={index} className="flex items-start gap-2">
                  <X className={`h-4 w-4 mt-0.5 flex-shrink-0 ${
                    isDarkMode ? 'text-red-400' : 'text-red-500'
                  }`} />
                  <span className={`text-sm ${
                    isDarkMode ? 'text-gray-500' : 'text-slate-500'
                  }`}>
                    {restriction}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Select Button */}
          <Button
            onClick={(e) => e.stopPropagation()}
            disabled={isCurrentPlan}
            className={`w-full mt-6 rounded-full font-light transition-all duration-500 transform hover:scale-105 ${
              isSelected
                ? isDarkMode
                  ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black border-0 shadow-xl'
                  : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black border-0 shadow-xl'
                : isCurrentPlan
                  ? isDarkMode
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30 cursor-not-allowed'
                    : 'bg-green-100 text-green-700 border border-green-200 cursor-not-allowed'
                  : isDarkMode
                    ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20 hover:text-white'
                    : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80 hover:text-slate-900'
            }`}
          >
            {isCurrentPlan ? 'Current Plan' : isSelected ? 'Selected' : 'Select Plan'}
          </Button>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className={`w-full max-w-6xl max-h-[90vh] overflow-y-auto backdrop-blur-xl border shadow-2xl ${
        isDarkMode 
          ? 'bg-slate-900/80 border-white/20' 
          : 'bg-white/80 border-blue-200/40'
      }`}>
        <CardHeader className="text-center relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className={`absolute right-2 top-2 rounded-full ${
              isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/20' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <X className="h-4 w-4" />
          </Button>

          <div className="space-y-4">
            <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center bg-gradient-to-br ${
              isDarkMode 
                ? 'from-purple-500 to-pink-600' 
                : 'from-blue-500 to-indigo-600'
            }`}>
              <Crown className="h-8 w-8 text-white" />
            </div>
            
            <div>
              <h2 className={`text-3xl font-light mb-2 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Choose Your Dream Plan
              </h2>
              <p className={`text-lg font-light ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                Unlock your potential with the perfect subscription
              </p>
            </div>

            {/* Billing Toggle */}
            <div className={`flex items-center justify-center gap-4 p-2 rounded-full backdrop-blur-lg ${
              isDarkMode ? 'bg-white/10' : 'bg-white/60'
            }`}>
              <Button
                variant={billingCycle === 'monthly' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setBillingCycle('monthly')}
                className={`rounded-full px-6 font-light ${
                  billingCycle === 'monthly'
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                    : isDarkMode
                      ? 'text-gray-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </Button>
              <Button
                variant={billingCycle === 'yearly' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setBillingCycle('yearly')}
                className={`rounded-full px-6 font-light relative ${
                  billingCycle === 'yearly'
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black'
                    : isDarkMode
                      ? 'text-gray-300 hover:text-white'
                      : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Yearly
                <Badge className="absolute -top-2 -right-2 bg-green-500 text-white text-xs px-2">
                  Save 20%
                </Badge>
              </Button>
            </div>
          </div>
        </CardHeader>

        <div className="px-6 pb-6">
          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {Object.entries(plans).map(([planId, plan]) => renderPlanCard(planId, plan))}
          </div>

          {/* Action Buttons */}
          {selectedPlan !== currentPlan && (
            <div className="flex justify-center gap-4">
              <Button
                variant="outline"
                onClick={onClose}
                className={`px-8 py-3 rounded-full font-light backdrop-blur-lg ${
                  isDarkMode 
                    ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                    : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
                }`}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpgrade}
                className={`gap-2 px-8 py-3 rounded-full font-light border-0 shadow-xl transition-all duration-500 transform hover:scale-105 ${
                  isDarkMode 
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
                }`}
              >
                <CreditCard className="h-4 w-4" />
                {selectedPlan === 'free' ? 'Downgrade' : 'Upgrade'} to {plans[selectedPlan].name}
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default SubscriptionManager;