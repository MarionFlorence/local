import React, { createContext, useContext, useState, useEffect } from 'react';

const SubscriptionContext = createContext();

export const useSubscription = () => {
  const context = useContext(SubscriptionContext);
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
};

export const SubscriptionProvider = ({ children }) => {
  const [subscription, setSubscription] = useState(() => {
    const saved = localStorage.getItem('user-subscription');
    return saved ? JSON.parse(saved) : {
      plan: 'free', // free, magician, pro
      status: 'active',
      startDate: new Date().toISOString(),
      endDate: null,
      features: {
        canCreateMultipleDreams: false,
        canUseAdvancedFeatures: false,
        canAccessAnalytics: false,
        maxDreamLists: 1,
        prioritySupport: false,
        customization: false
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('user-subscription', JSON.stringify(subscription));
  }, [subscription]);

  const updateSubscription = (newPlan) => {
    const planFeatures = {
      free: {
        canCreateMultipleDreams: false,
        canUseAdvancedFeatures: false,
        canAccessAnalytics: false,
        maxDreamLists: 1,
        prioritySupport: false,
        customization: false
      },
      magician: {
        canCreateMultipleDreams: false,
        canUseAdvancedFeatures: true,
        canAccessAnalytics: false,
        maxDreamLists: 1,
        prioritySupport: false,
        customization: false,
        magicianBadge: true,
        unlimitedContributions: true,
        personalMessages: true,
        socialIntegration: true,
        cosmicSounds: true,
        priorityContributions: true
      },
      pro: {
        canCreateMultipleDreams: true,
        canUseAdvancedFeatures: true,
        canAccessAnalytics: true,
        maxDreamLists: Infinity,
        prioritySupport: true,
        customization: true,
        magicianBadge: true,
        unlimitedContributions: true,
        personalMessages: true,
        socialIntegration: true,
        cosmicSounds: true,
        priorityContributions: true,
        bulkImport: true,
        customUrls: true,
        advancedPrivacy: true,
        collaboration: true,
        dataExport: true,
        premiumTemplates: true
      }
    };

    setSubscription(prev => ({
      ...prev,
      plan: newPlan,
      features: planFeatures[newPlan],
      startDate: new Date().toISOString(),
      endDate: newPlan === 'free' ? null : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
    }));
  };

  const canCreateDream = () => {
    if (subscription.plan === 'pro') return true;
    // For free and magician users, check if they already have a dream list
    return subscription.features.maxDreamLists > 0; // This would be checked against actual user data
  };

  const getUpgradeMessage = (feature) => {
    const messages = {
      multipleDreams: 'Upgrade to Dream Creator Pro to create unlimited dream lists!',
      analytics: 'Unlock analytics with Dream Creator Pro subscription!',
      customization: 'Get advanced customization with Dream Creator Pro!',
      prioritySupport: 'Get priority support with Dream Creator Pro!',
      magicianFeatures: 'Become a Magician to unlock contribution features!'
    };
    return messages[feature] || 'Upgrade your subscription to unlock this feature!';
  };

  const isPlan = (planName) => subscription.plan === planName;

  const hasFeature = (featureName) => {
    return subscription.features[featureName] || false;
  };

  return (
    <SubscriptionContext.Provider value={{
      subscription,
      updateSubscription,
      canCreateDream,
      getUpgradeMessage,
      isPlan,
      hasFeature
    }}>
      {children}
    </SubscriptionContext.Provider>
  );
};