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
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslation } from '../utils/i18n';
import { useToast } from '../hooks/use-toast';

const SubscriptionManager = ({ isOpen, onClose, currentPlan = 'free', onUpgrade }) => {
  const { theme, isOrangeMode, isBlueMode } = useTheme();
  const { language } = useLanguage();
  const { t } = useTranslation(language);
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
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999] p-8">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        {/* Header - Even Smaller */}
        <div className="relative p-4 text-center border-b border-gray-200">
          <button
            onClick={onClose}
            className="absolute right-3 top-3 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <X className="h-4 w-4 text-gray-600" />
          </button>
          
          <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
            isOrangeMode 
              ? 'bg-gradient-to-br from-orange-500 to-orange-600' 
              : 'bg-gradient-to-br from-blue-500 to-blue-600'
          }`}>
            <Crown className="h-6 w-6 text-white" />
          </div>
          
          <h2 className="text-xl font-bold text-gray-900 mb-1">
            {t('chooseYourDreamPlan')}
          </h2>
          <p className="text-sm text-gray-600">
            {t('unlockYourPotential')}
          </p>
        </div>

        {/* Plans - Even More Compact */}
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            
            {/* Free Plan */}
            <div className={`border-2 rounded-lg p-3 bg-white transition-colors ${
              selectedPlan === 'free' 
                ? isOrangeMode 
                  ? 'border-orange-400 bg-orange-50' 
                  : 'border-blue-400 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}>
              <div className="text-center mb-3">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gray-100 flex items-center justify-center">
                  <Heart className="h-5 w-5 text-gray-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{t('dreamer')}</h3>
                <p className="text-xs text-gray-600 mb-2">{t('perfectForGettingStarted')}</p>
                <div className="text-2xl font-bold text-gray-900">{t('free')}</div>
              </div>
              
              <ul className="space-y-1 mb-3">
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">1 {t('dreamList')}</span>
                </li>
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{t('basicSharing')}</span>
                </li>
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{t('communitySupport')}</span>
                </li>
              </ul>
              
              <button 
                onClick={() => setSelectedPlan('free')}
                className={`w-full py-2 px-3 rounded-full font-medium text-xs transition-all ${
                  selectedPlan === 'free'
                    ? isOrangeMode
                      ? 'bg-orange-500 text-white'
                      : 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {selectedPlan === 'free' ? t('selected') : t('selectPlan')}
              </button>
            </div>

            {/* Paid Plan */}
            <div className={`border-2 rounded-lg p-3 transition-colors relative ${
              selectedPlan === 'magician'
                ? isOrangeMode 
                  ? 'border-orange-400 bg-orange-50' 
                  : 'border-blue-400 bg-blue-50'
                : isOrangeMode
                  ? 'border-orange-200 bg-orange-25 hover:border-orange-300'
                  : 'border-blue-200 bg-blue-25 hover:border-blue-300'
            }`}>
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium text-white ${
                  isOrangeMode 
                    ? 'bg-orange-500' 
                    : 'bg-blue-500'
                }`}>
                  {t('mostPopular')}
                </span>
              </div>
              
              <div className="text-center mb-3">
                <div className="w-10 h-10 mx-auto mb-2 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{t('magician')}</h3>
                <p className="text-xs text-gray-600 mb-2">{t('forSeriousDreamers')}</p>
                <div className="text-2xl font-bold text-gray-900">$9.99<span className="text-sm text-gray-600">{t('perMonth')}</span></div>
              </div>
              
              <ul className="space-y-1 mb-3">
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{t('unlimitedDreamLists')}</span>
                </li>
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{t('advancedAnalytics')}</span>
                </li>
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{t('prioritySupport')}</span>
                </li>
                <li className="flex items-center gap-2 text-xs">
                  <Check className="h-3 w-3 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{t('customCategories')}</span>
                </li>
              </ul>
              
              <button 
                onClick={() => setSelectedPlan('magician')}
                className={`w-full py-2 px-3 rounded-full font-medium text-xs transition-all ${
                  selectedPlan === 'magician'
                    ? isOrangeMode
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                      : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                    : isOrangeMode
                      ? 'bg-orange-500 text-white hover:bg-orange-600'
                      : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {selectedPlan === 'magician' ? t('selected') : t('selectPlan')}
              </button>
            </div>
          </div>

          {/* Action Buttons - Even Smaller */}
          <div className="flex justify-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-full font-medium text-xs text-gray-600 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              onClick={handleUpgrade}
              className={`px-4 py-2 rounded-full font-medium text-xs text-white transition-all transform hover:scale-105 ${
                isOrangeMode 
                  ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700' 
                  : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
              }`}
            >
              {t('upgradeTo')} {selectedPlan === 'free' ? t('dreamer') : t('magician')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionManager;