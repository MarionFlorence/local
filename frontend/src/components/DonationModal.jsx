import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  X, 
  CreditCard, 
  Heart, 
  CheckCircle, 
  Loader2,
  Shield,
  Gift,
  ArrowRight,
  Users,
  MessageCircle,
  Sparkles,
  Star
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useTheme } from '../contexts/ThemeContext';

const DonationModal = ({ 
  isOpen, 
  onClose, 
  item, 
  wishlistTitle, 
  onDonationSuccess,
  minAmount = 5
}) => {
  const { toast } = useToast();
  const { isDarkMode } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [donationStep, setDonationStep] = useState('amount'); // amount, payment, processing, success
  const [donationAmount, setDonationAmount] = useState('');
  const [personalMessage, setPersonalMessage] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  if (!isOpen) return null;

  const remainingAmount = item.price - item.contributedAmount;
  const maxAmount = remainingAmount;

  // Cosmic sound effects
  const playCosmicSound = (type) => {
    // This would play different cosmic sounds based on donation amount
    // For now, we'll simulate the sound effect
    console.log(`🔊 Playing cosmic ${type} sound effect`);
    
    // In a real implementation, you'd use:
    // const audio = new Audio(`/sounds/cosmic-${type}.mp3`);
    // audio.play();
  };

  const handleAmountChange = (value) => {
    const numValue = parseFloat(value);
    if (numValue >= minAmount && numValue <= maxAmount) {
      setDonationAmount(value);
    } else if (value === '') {
      setDonationAmount('');
    }
  };

  const handleDonation = async () => {
    setIsProcessing(true);
    setDonationStep('processing');

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setDonationStep('success');
      
      // Play cosmic success sound
      playCosmicSound('donation');
      
      // Show success notification
      toast({
        title: "🌟 Cosmic Contribution Successful!",
        description: `You've contributed $${donationAmount} to help make "${item.name}" come true!`,
        duration: 5000,
      });

      // Call success callback after a delay to show success animation
      setTimeout(() => {
        onDonationSuccess(item.id, parseFloat(donationAmount), {
          message: personalMessage,
          anonymous: isAnonymous
        });
        onClose();
        resetModal();
      }, 2500);

    } catch (error) {
      setIsProcessing(false);
      setDonationStep('amount');
      toast({
        title: "Donation Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  const resetModal = () => {
    setDonationStep('amount');
    setDonationAmount('');
    setPersonalMessage('');
    setIsAnonymous(false);
    setIsProcessing(false);
    setCardDetails({
      number: '',
      expiry: '',
      cvv: '',
      name: ''
    });
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  const renderAmountStep = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
          isDarkMode 
            ? 'bg-gradient-to-br from-purple-500 to-pink-600' 
            : 'bg-gradient-to-br from-blue-500 to-indigo-600'
        }`}>
          <Gift className="h-8 w-8 text-white" />
        </div>
        <h2 className={`text-2xl font-light ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Join & Donate
        </h2>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-300' : 'text-slate-600'
        }`}>
          Every contribution brings us closer to the dream
        </p>
      </div>

      {/* Item Details */}
      <Card className={`backdrop-blur-lg border ${
        isDarkMode 
          ? 'bg-white/10 border-white/20' 
          : 'bg-white/60 border-blue-200/50'
      }`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <img 
              src={item.image} 
              alt={item.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h3 className={`font-medium ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                {item.name}
              </h3>
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                From "{wishlistTitle}"
              </p>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={`text-xs ${
                  isDarkMode 
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/30' 
                    : 'bg-blue-100 text-blue-700 border-blue-200'
                }`}>
                  ${remainingAmount} remaining
                </Badge>
                <Badge className={`text-xs ${
                  isDarkMode 
                    ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                    : 'bg-green-100 text-green-700 border-green-200'
                }`}>
                  ${item.contributedAmount} raised
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Donation Amount */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label className={`text-sm ${
            isDarkMode ? 'text-gray-300' : 'text-slate-600'
          }`}>
            Donation Amount (Min: ${minAmount})
          </Label>
          <div className="relative">
            <span className={`absolute left-3 top-1/2 transform -translate-y-1/2 text-lg font-light ${
              isDarkMode ? 'text-gray-400' : 'text-slate-600'
            }`}>
              $
            </span>
            <Input
              type="number"
              placeholder={`${minAmount}`}
              value={donationAmount}
              onChange={(e) => handleAmountChange(e.target.value)}
              min={minAmount}
              max={maxAmount}
              className={`pl-8 text-lg font-light backdrop-blur-lg ${
                isDarkMode 
                  ? 'bg-white/10 border-white/20 text-white placeholder:text-gray-500' 
                  : 'bg-white/60 border-blue-200/50 text-slate-900'
              }`}
            />
          </div>
          <p className={`text-xs ${
            isDarkMode ? 'text-gray-500' : 'text-slate-500'
          }`}>
            You can contribute between ${minAmount} - ${maxAmount}
          </p>
        </div>

        {/* Quick Amount Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {[10, 25, 50, 100].filter(amount => amount <= maxAmount).map((amount) => (
            <Button
              key={amount}
              variant="outline"
              size="sm"
              onClick={() => setDonationAmount(amount.toString())}
              className={`backdrop-blur-lg font-light ${
                donationAmount === amount.toString()
                  ? isDarkMode
                    ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400'
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-black border-yellow-400'
                  : isDarkMode
                    ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'
                    : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
              }`}
            >
              ${amount}
            </Button>
          ))}
        </div>
      </div>

      {/* Personal Message */}
      <div className="space-y-2">
        <Label className={`text-sm ${
          isDarkMode ? 'text-gray-300' : 'text-slate-600'
        }`}>
          Personal Message (Optional)
        </Label>
        <Textarea
          placeholder="Add a personal message of support..."
          value={personalMessage}
          onChange={(e) => setPersonalMessage(e.target.value)}
          maxLength={200}
          className={`backdrop-blur-lg resize-none ${
            isDarkMode 
              ? 'bg-white/10 border-white/20 text-white placeholder:text-gray-500' 
              : 'bg-white/60 border-blue-200/50 text-slate-900'
          }`}
        />
        <p className={`text-xs ${
          isDarkMode ? 'text-gray-500' : 'text-slate-500'
        }`}>
          {personalMessage.length}/200 characters
        </p>
      </div>

      {/* Anonymous Option */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="anonymous"
          checked={isAnonymous}
          onChange={(e) => setIsAnonymous(e.target.checked)}
          className="rounded"
        />
        <Label htmlFor="anonymous" className={`text-sm cursor-pointer ${
          isDarkMode ? 'text-gray-300' : 'text-slate-600'
        }`}>
          Donate anonymously
        </Label>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={handleClose}
          className={`flex-1 backdrop-blur-lg rounded-full font-light ${
            isDarkMode 
              ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
              : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
          }`}
        >
          Cancel
        </Button>
        <Button
          onClick={() => setDonationStep('payment')}
          disabled={!donationAmount || parseFloat(donationAmount) < minAmount}
          className={`flex-1 gap-2 rounded-full font-light border-0 shadow-xl transition-all duration-500 transform hover:scale-105 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
              : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
          }`}
        >
          <Heart className="h-4 w-4" />
          Continue to Payment
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderPaymentStep = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
          isDarkMode 
            ? 'bg-gradient-to-br from-green-500 to-emerald-600' 
            : 'bg-gradient-to-br from-green-500 to-emerald-600'
        }`}>
          <CreditCard className="h-8 w-8 text-white" />
        </div>
        <h2 className={`text-2xl font-light ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Complete Your Donation
        </h2>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-300' : 'text-slate-600'
        }`}>
          Secure payment via Monobank
        </p>
      </div>

      {/* Donation Summary */}
      <Card className={`backdrop-blur-lg border ${
        isDarkMode 
          ? 'bg-white/10 border-white/20' 
          : 'bg-white/60 border-blue-200/50'
      }`}>
        <CardContent className="p-4">
          <div className="flex justify-between items-center">
            <span className={`font-light ${
              isDarkMode ? 'text-gray-300' : 'text-slate-600'
            }`}>
              Donation Amount
            </span>
            <span className={`text-2xl font-light ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              ${donationAmount}
            </span>
          </div>
          {personalMessage && (
            <div className="mt-3 pt-3 border-t border-white/20">
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                Message: "{personalMessage}"
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Payment Form */}
      <Card className={`backdrop-blur-lg border ${
        isDarkMode 
          ? 'bg-white/10 border-white/20' 
          : 'bg-white/60 border-blue-200/50'
      }`}>
        <CardHeader className="pb-3">
          <CardTitle className={`text-lg font-light flex items-center gap-2 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white text-xs font-bold">mono</span>
            </div>
            Monobank Payment
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-2">
              <Label className={`text-sm ${
                isDarkMode ? 'text-gray-300' : 'text-slate-600'
              }`}>
                Card Number
              </Label>
              <Input
                placeholder="5375 4141 0000 0047"
                value={cardDetails.number}
                onChange={(e) => setCardDetails({...cardDetails, number: e.target.value})}
                className={`backdrop-blur-lg ${
                  isDarkMode 
                    ? 'bg-white/10 border-white/20 text-white placeholder:text-gray-500' 
                    : 'bg-white/60 border-blue-200/50 text-slate-900'
                }`}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label className={`text-sm ${
                  isDarkMode ? 'text-gray-300' : 'text-slate-600'
                }`}>
                  Expiry
                </Label>
                <Input
                  placeholder="MM/YY"
                  value={cardDetails.expiry}
                  onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                  className={`backdrop-blur-lg ${
                    isDarkMode 
                      ? 'bg-white/10 border-white/20 text-white placeholder:text-gray-500' 
                      : 'bg-white/60 border-blue-200/50 text-slate-900'
                  }`}
                />
              </div>
              <div className="space-y-2">
                <Label className={`text-sm ${
                  isDarkMode ? 'text-gray-300' : 'text-slate-600'
                }`}>
                  CVV
                </Label>
                <Input
                  placeholder="123"
                  value={cardDetails.cvv}
                  onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                  className={`backdrop-blur-lg ${
                    isDarkMode 
                      ? 'bg-white/10 border-white/20 text-white placeholder:text-gray-500' 
                      : 'bg-white/60 border-blue-200/50 text-slate-900'
                  }`}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Badge */}
      <div className={`flex items-center justify-center gap-2 text-sm ${
        isDarkMode ? 'text-gray-400' : 'text-slate-600'
      }`}>
        <Shield className="h-4 w-4" />
        <span>Secured by Monobank with 256-bit encryption</span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={() => setDonationStep('amount')}
          className={`flex-1 backdrop-blur-lg rounded-full font-light ${
            isDarkMode 
              ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
              : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
          }`}
        >
          Back
        </Button>
        <Button
          onClick={handleDonation}
          disabled={isProcessing}
          className={`flex-1 gap-2 rounded-full font-light border-0 shadow-xl transition-all duration-500 transform hover:scale-105 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
              : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
          }`}
        >
          <Sparkles className="h-4 w-4" />
          Donate ${donationAmount}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );

  const renderProcessingStep = () => (
    <div className="text-center space-y-6 py-8">
      <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${
        isDarkMode 
          ? 'bg-gradient-to-br from-purple-500 to-pink-500' 
          : 'bg-gradient-to-br from-purple-600 to-pink-600'
      }`}>
        <Loader2 className="h-10 w-10 text-white animate-spin" />
      </div>
      <div className="space-y-2">
        <h3 className={`text-xl font-light ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Processing Your Cosmic Contribution
        </h3>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-400' : 'text-slate-600'
        }`}>
          Securely processing your donation through Monobank...
        </p>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="text-center space-y-6 py-8">
      <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center ${
        isDarkMode 
          ? 'bg-gradient-to-br from-green-500 to-emerald-500' 
          : 'bg-gradient-to-br from-green-600 to-emerald-600'
      }`}>
        <CheckCircle className="h-10 w-10 text-white" />
      </div>
      <div className="space-y-2">
        <h3 className={`text-xl font-light ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Cosmic Contribution Success! ✨
        </h3>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-400' : 'text-slate-600'
        }`}>
          Your ${donationAmount} donation is helping make dreams come true!
        </p>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className={`w-full max-w-md backdrop-blur-xl border shadow-2xl ${
        isDarkMode 
          ? 'bg-slate-900/80 border-white/20' 
          : 'bg-white/80 border-blue-200/40'
      }`}>
        <CardHeader className="relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            className={`absolute right-2 top-2 rounded-full ${
              isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/20' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="px-6 pb-6">
          {donationStep === 'amount' && renderAmountStep()}
          {donationStep === 'payment' && renderPaymentStep()}
          {donationStep === 'processing' && renderProcessingStep()}
          {donationStep === 'success' && renderSuccessStep()}
        </CardContent>
      </Card>
    </div>
  );
};

export default DonationModal;