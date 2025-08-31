import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  X,
  Trash2,
  Star,
  Sparkles,
  TrendingUp,
  Eye,
  EyeOff
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useToast } from '../hooks/use-toast';
import { mockCategories } from '../data/mockData';

const CategoryManager = ({ isOpen, onClose, onCategoriesUpdate }) => {
  const { isDarkMode } = useTheme();
  const { toast } = useToast();
  const [categories, setCategories] = useState(mockCategories);

  if (!isOpen) return null;

  const handleDeleteCategory = (categoryId) => {
    if (categoryId === 'dreams') {
      toast({
        title: "Cannot Delete Dreams",
        description: "The Dreams category is featured and cannot be deleted.",
        variant: "destructive"
      });
      return;
    }

    setCategories(prev => prev.filter(cat => cat.id !== categoryId));
    toast({
      title: "Category Deleted",
      description: "The category has been removed from your list.",
    });
  };

  const handleToggleVisibility = (categoryId) => {
    setCategories(prev => prev.map(cat => 
      cat.id === categoryId 
        ? { ...cat, hidden: !cat.hidden }
        : cat
    ));
  };

  const saveChanges = () => {
    onCategoriesUpdate(categories);
    toast({
      title: "Categories Updated!",
      description: "Your category preferences have been saved.",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <Card className={`w-full max-w-2xl max-h-[80vh] backdrop-blur-xl border shadow-2xl ${
        isDarkMode 
          ? 'bg-slate-900/80 border-white/20' 
          : 'bg-white/80 border-blue-200/40'
      }`}>
        <CardHeader className="relative">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isDarkMode 
                ? 'bg-gradient-to-br from-purple-500 to-pink-600' 
                : 'bg-gradient-to-br from-blue-500 to-indigo-600'
            }`}>
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className={`text-xl font-light ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                Manage Categories
              </CardTitle>
              <p className={`text-sm ${
                isDarkMode ? 'text-gray-400' : 'text-slate-600'
              }`}>
                Customize your dream categories
              </p>
            </div>
          </div>
          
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
        
        <div className="overflow-y-auto max-h-96 px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((category) => (
              <Card 
                key={category.id}
                className={`backdrop-blur-lg border transition-all duration-300 hover:scale-[1.02] ${
                  category.hidden
                    ? isDarkMode 
                      ? 'bg-white/5 border-white/10 opacity-50' 
                      : 'bg-white/30 border-blue-200/30 opacity-50'
                    : isDarkMode 
                      ? 'bg-white/10 border-white/20' 
                      : 'bg-white/60 border-blue-200/50'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center text-lg"
                        style={{ backgroundColor: category.color + '20' }}
                      >
                        {category.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className={`font-medium ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            {category.name}
                          </h3>
                          {category.featured && (
                            <Badge className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-black text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                          {category.popular && (
                            <Badge className={`text-xs ${
                              isDarkMode 
                                ? 'bg-green-500/20 text-green-300 border-green-500/30' 
                                : 'bg-green-100 text-green-700 border-green-200'
                            }`}>
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Most Wanted
                            </Badge>
                          )}
                        </div>
                        <p className={`text-xs ${
                          isDarkMode ? 'text-gray-400' : 'text-slate-600'
                        }`}>
                          {category.id === 'dreams' ? 'Your biggest aspirations and life goals' : 
                           category.id === 'birthday' ? 'Special birthday wishes' :
                           category.id === 'travel' ? 'Adventure and exploration dreams' :
                           category.id === 'gadgets' ? 'Latest tech and devices' :
                           'Category for your dreams'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleVisibility(category.id)}
                        className={`p-2 rounded-full ${
                          isDarkMode 
                            ? 'text-gray-400 hover:text-white hover:bg-white/20' 
                            : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                        }`}
                      >
                        {category.hidden ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                      
                      {category.id !== 'dreams' && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteCategory(category.id)}
                          className={`p-2 rounded-full ${
                            isDarkMode 
                              ? 'text-gray-500 hover:text-red-400 hover:bg-red-500/10' 
                              : 'text-slate-500 hover:text-red-600 hover:bg-red-100'
                          }`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className={`p-6 border-t flex gap-3 ${
          isDarkMode ? 'border-white/20' : 'border-blue-200/30'
        }`}>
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
            onClick={saveChanges}
            className={`flex-1 gap-2 rounded-full font-light border-0 shadow-xl transition-all duration-500 transform hover:scale-105 ${
              isDarkMode 
                ? 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black' 
                : 'bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default CategoryManager;