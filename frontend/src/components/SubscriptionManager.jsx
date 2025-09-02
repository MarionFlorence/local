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
  const { theme, isOrangeMode, isBlueMode } = useTheme();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);
  const [billingCycle, setBillingCycle] = useState('monthly'); // monthly, yearly

  if (!isOpen) return null;

  const handleSelectPlan = (planId) => {
    setSelectedPlan(planId);
  };

  const handleUpgrade = () => {
    if (onUpgrade) {
      onUpgrade(selectedPlan);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto">
        {/* Header - Smaller */}
        <div className="relative p-6 text-center border-b border-gray-200">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
          
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
            isOrangeMode 
              ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
              : 'bg-gradient-to-br from-blue-500 to-blue-600'
          }`}>
            <Crown className="h-8 w-8 text-white" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Choose Your Dream Plan
          </h2>
          <p className="text-base text-gray-600">
            Unlock your potential with the perfect subscription
          </p>
        </div>

        {/* Plans - Smaller */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            
            {/* Free Plan */}
            <div className="border-2 border-gray-200 rounded-xl p-4 bg-white hover:border-blue-300 transition-colors">
              <div className="text-center mb-4">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
                  <Heart className="h-6 w-6 text-gray-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Dreamer</h3>
                <p className="text-sm text-gray-600 mb-3">Perfect for getting started</p>
                <div className="text-3xl font-bold text-gray-900">Free</div>
              </div>
              
              <ul className="space-y-2 mb-4">
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">1 dream list</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Basic sharing</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Community support</span>
                </li>
              </ul>
              
              <button 
                onClick={() => setSelectedPlan('free')}
                className={`w-full py-2 px-4 rounded-full font-medium text-sm transition-all ${
                  selectedPlan === 'free'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {selectedPlan === 'free' ? 'Selected' : 'Select Plan'}
              </button>
            </div>

            {/* Paid Plan */}
            <div className="border-2 border-blue-200 rounded-xl p-4 bg-blue-50 hover:border-blue-400 transition-colors relative">
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                  Most Popular
                </span>
              </div>
              
              <div className="text-center mb-4">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Magician</h3>
                <p className="text-sm text-gray-600 mb-3">For serious dreamers</p>
                <div className="text-3xl font-bold text-gray-900">$9.99<span className="text-base text-gray-600">/month</span></div>
              </div>
              
              <ul className="space-y-2 mb-4">
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Unlimited dream lists</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Advanced analytics</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Priority support</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Custom categories</span>
                </li>
              </ul>
              
              <button 
                onClick={() => setSelectedPlan('magician')}
                className={`w-full py-2 px-4 rounded-full font-medium text-sm transition-all ${
                  selectedPlan === 'magician'
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-blue-600 text-white hover:bg-blue-700'
                }`}
              >
                {selectedPlan === 'magician' ? 'Selected' : 'Select Plan'}
              </button>
            </div>
          </div>

          {/* Action Buttons - Smaller */}
          <div className="flex justify-center gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 rounded-full font-medium text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleUpgrade}
              className={`px-6 py-2 rounded-full font-medium text-sm text-white transition-all transform hover:scale-105 ${
                isOrangeMode 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700' 
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
              }`}
            >
              Upgrade to {selectedPlan === 'free' ? 'Dreamer' : 'Magician'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManager;