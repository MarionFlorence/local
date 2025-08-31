import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  X, 
  CreditCard, 
  Sparkles, 
  CheckCircle, 
  Loader2,
  Shield,
  Heart,
  Gift,
  ArrowRight
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { useTheme } from '../contexts/ThemeContext';

const PaymentModal = ({ 
  isOpen, 
  onClose, 
  item, 
  wishlistTitle, 
  onPaymentSuccess 
}) => {
  const { toast } = useToast();
  const { isDarkMode } = useTheme();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState('confirm'); // confirm, processing, success
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });

  if (!isOpen) return null;

  const remainingAmount = item.price - item.contributedAmount;

  const handlePayment = async () => {
    setIsProcessing(true);
    setPaymentStep('processing');

    // Mock payment processing with Monobank
    try {
      await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate API call
      
      setPaymentStep('success');
      
      // Show success notification
      toast({
        title: "🎉 Wish Fulfilled!",
        description: `You've successfully made ${item.name} come true for ${wishlistTitle}!`,
        duration: 5000,
      });

      // Call success callback after a delay to show success animation
      setTimeout(() => {
        onPaymentSuccess(item.id, remainingAmount);
        onClose();
        setPaymentStep('confirm');
        setIsProcessing(false);
      }, 2000);

    } catch (error) {
      setIsProcessing(false);
      setPaymentStep('confirm');
      toast({
        title: "Payment Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  const renderConfirmStep = () => (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
          isDarkMode 
            ? 'bg-gradient-to-br from-pink-500 to-violet-600' 
            : 'bg-gradient-to-br from-purple-500 to-pink-500'
        }`}>
          <Sparkles className="h-8 w-8 text-white" />
        </div>
        <h2 className={`text-2xl font-light ${
          isDarkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Make This Wish Come True
        </h2>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-300' : 'text-slate-600'
        }`}>
          You're about to fulfill someone's dream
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
                    ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                    : 'bg-green-100 text-green-700 border-green-200'
                }`}>
                  ${remainingAmount} remaining
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Method */}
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
                className={`${
                  isDarkMode 
                    ? 'bg-white/5 border-white/10 text-white placeholder:text-gray-500' 
                    : 'bg-white/50 border-slate-200/50 text-slate-900'
                } backdrop-blur-sm`}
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
                  className={`${
                    isDarkMode 
                      ? 'bg-white/5 border-white/10 text-white placeholder:text-gray-500' 
                      : 'bg-white/50 border-slate-200/50 text-slate-900'
                  } backdrop-blur-sm`}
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
                  className={`${
                    isDarkMode 
                      ? 'bg-white/5 border-white/10 text-white placeholder:text-gray-500' 
                      : 'bg-white/50 border-slate-200/50 text-slate-900'
                  } backdrop-blur-sm`}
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

      {/* Total & Action */}
      <div className="space-y-4">
        <div className={`text-center py-4 px-6 rounded-2xl ${
          isDarkMode 
            ? 'bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/20' 
            : 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200/50'
        }`}>
          <p className={`text-sm ${
            isDarkMode ? 'text-gray-300' : 'text-slate-600'
          }`}>
            Total Payment
          </p>
          <p className={`text-3xl font-light ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            ${remainingAmount}
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onClose}
            className={`flex-1 backdrop-blur-lg rounded-full font-light ${
              isDarkMode 
                ? 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20' 
                : 'bg-white/60 border-blue-200/50 text-slate-600 hover:bg-white/80'
            }`}
          >
            Cancel
          </Button>
          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className={`flex-1 gap-2 rounded-full font-light border-0 shadow-xl transition-all duration-500 transform hover:scale-105 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
            }`}
          >
            <Heart className="h-4 w-4" />
            Make Wish Come True
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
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
          Processing Payment
        </h3>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-400' : 'text-slate-600'
        }`}>
          Securely processing your payment through Monobank...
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
          Wish Fulfilled! 🎉
        </h3>
        <p className={`text-sm ${
          isDarkMode ? 'text-gray-400' : 'text-slate-600'
        }`}>
          You've successfully made someone's dream come true!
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
            onClick={onClose}
            className={`absolute right-2 top-2 rounded-full ${
              isDarkMode ? 'text-gray-400 hover:text-white hover:bg-white/20' : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="px-6 pb-6">
          {paymentStep === 'confirm' && renderConfirmStep()}
          {paymentStep === 'processing' && renderProcessingStep()}
          {paymentStep === 'success' && renderSuccessStep()}
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentModal;