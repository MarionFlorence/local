import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Plus, X, Image, DollarSign, Loader2, ArrowLeft } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage } from '../contexts/LanguageContext';
import { mockCategories } from '../data/mockData';
import ImageUpload from './ImageUpload';

const DreamListCreator = ({ onBack, onCreateSuccess }) => {
  const { theme, isDarkMode } = useTheme();
  const { language } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'dreams',
    isPublic: true,
    items: []
  });
  const [newItem, setNewItem] = useState({
    name: '',
    price: '',
    description: '',
    image: null
  });
  const [showAddItem, setShowAddItem] = useState(false);

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleItemChange = (field, value) => {
    setNewItem(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addItem = () => {
    if (!newItem.name || !newItem.price) return;

    const item = {
      id: Date.now().toString(),
      name: newItem.name,
      price: parseFloat(newItem.price),
      description: newItem.description,
      image: newItem.image || 'https://via.placeholder.com/150x150?text=Dream+Item',
      contributedAmount: 0,
      purchased: false
    };

    console.log('Adding item:', item);
    console.log('Current formData.items before:', formData.items);

    setFormData(prev => {
      const updatedFormData = {
        ...prev,
        items: [...prev.items, item]
      };
      console.log('Updated formData.items:', updatedFormData.items);
      return updatedFormData;
    });

    setNewItem({ name: '', price: '', description: '', image: null });
    setShowAddItem(false);
  };

  const removeItem = (itemId) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || formData.items.length === 0) return;

    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const dreamList = {
        id: Date.now().toString(),
        title: formData.title,
        description: formData.description,
        category: formData.category,
        isPublic: formData.isPublic,
        items: formData.items,
        totalValue: formData.items.reduce((sum, item) => sum + item.price, 0),
        contributedValue: 0,
        contributors: [],
        createdAt: new Date().toISOString()
      };

      onCreateSuccess && onCreateSuccess(dreamList);
      
    } catch (error) {
      console.error('Error creating dream list:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalValue = formData.items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen relative overflow-hidden transition-all duration-1000">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/6 right-1/4 w-96 h-96 rounded-full border border-blue-300/30 animate-pulse"></div>
        <div className="absolute top-1/6 right-1/4 w-80 h-80 rounded-full border border-blue-400/40 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 rounded-full border border-blue-400/35 animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-blue-300/40 to-blue-400/40 blur-3xl animate-pulse delay-3000"></div>
      </div>

      <div className="relative z-10 p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="ghost"
              onClick={onBack}
              className="rounded-full p-3 transition-all duration-500 transform hover:scale-105 text-black/70 hover:text-black hover:bg-black/10"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div>
              <h1 className="text-4xl md:text-5xl font-light mb-2 text-black">
                Create Dream List
              </h1>
              <p className="text-lg font-light text-black/70">
                Share your dreams and let others help make them come true
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Basic Information */}
            <Card className={`backdrop-blur-lg border shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/40 border-blue-200/40'
            }`}>
              <CardHeader>
                <CardTitle className="text-xl font-light text-black">
                  Dream List Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-light text-black/70">
                    Dream List Title *
                  </label>
                  <Input
                    value={formData.title}
                    onChange={(e) => handleFormChange('title', e.target.value)}
                    placeholder="Enter your dream list title..."
                    className="bg-white/50 border-blue-200/40 text-black placeholder:text-black/50"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-light text-black/70">
                    Description
                  </label>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    placeholder="Describe your dream list..."
                    className="bg-white/50 border-blue-200/40 text-black placeholder:text-black/50"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-light text-black/70">
                      Category
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleFormChange('category', e.target.value)}
                      className="w-full p-3 rounded-lg bg-white/50 border border-blue-200/40 text-black"
                    >
                      {mockCategories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.icon} {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-light text-black/70">
                      Visibility
                    </label>
                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant={formData.isPublic ? 'default' : 'outline'}
                        onClick={() => handleFormChange('isPublic', true)}
                        className={`flex-1 ${
                          formData.isPublic 
                            ? 'bg-gradient-to-r from-blue-400 to-blue-600 text-white' 
                            : 'bg-white/50 text-black border-blue-200/40'
                        }`}
                      >
                        Public
                      </Button>
                      <Button
                        type="button"
                        variant={!formData.isPublic ? 'default' : 'outline'}
                        onClick={() => handleFormChange('isPublic', false)}
                        className={`flex-1 ${
                          !formData.isPublic 
                            ? 'bg-gradient-to-r from-gray-400 to-gray-600 text-white' 
                            : 'bg-white/50 text-black border-blue-200/40'
                        }`}
                      >
                        Private
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dream Items */}
            <Card className={`backdrop-blur-lg border shadow-xl ${
              isDarkMode 
                ? 'bg-white/10 border-white/20' 
                : 'bg-white/40 border-blue-200/40'
            }`}>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-xl font-light text-black">
                      Dream Items ({formData.items.length})
                    </CardTitle>
                    {/* Debug info */}
                    <div className="text-xs text-blue-600 mt-1">
                      Debug: {JSON.stringify(formData.items.map(item => item.name))}
                    </div>
                    {totalValue > 0 && (
                      <p className="text-sm font-light text-black/70 mt-1">
                        Total Value: ${totalValue.toLocaleString()}
                      </p>
                    )}
                  </div>
                  <Button
                    type="button"
                    onClick={() => setShowAddItem(true)}
                    className="gap-2 bg-gradient-to-r from-blue-400 to-blue-600 text-white rounded-full px-6"
                  >
                    <Plus className="h-4 w-4" />
                    Add Item
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Add Item Form */}
                {showAddItem && (
                  <Card className="bg-white/60 border-blue-200/50">
                    <CardContent className="p-6 space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium text-black">Add New Item</h3>
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={() => setShowAddItem(false)}
                          className="rounded-full p-2"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-sm font-light text-black/70">
                            Item Name *
                          </label>
                          <Input
                            value={newItem.name}
                            onChange={(e) => handleItemChange('name', e.target.value)}
                            placeholder="Enter item name..."
                            className="bg-white/70 border-blue-200/40 text-black"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-sm font-light text-black/70">
                            Price (USD) *
                          </label>
                          <Input
                            type="number"
                            value={newItem.price}
                            onChange={(e) => handleItemChange('price', e.target.value)}
                            placeholder="0.00"
                            className="bg-white/70 border-blue-200/40 text-black"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-light text-black/70">
                          Description
                        </label>
                        <Textarea
                          value={newItem.description}
                          onChange={(e) => handleItemChange('description', e.target.value)}
                          placeholder="Describe this item..."
                          className="bg-white/70 border-blue-200/40 text-black"
                          rows={2}
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-light text-black/70">
                          Item Photo
                        </label>
                        <ImageUpload
                          onImageUpload={(imageData) => handleItemChange('image', imageData)}
                          currentImage={newItem.image}
                        />
                      </div>

                      <div className="flex gap-3 pt-4">
                        <Button
                          type="button"
                          id="add-item-to-list-btn"
                          onClick={addItem}
                          disabled={!newItem.name || !newItem.price}
                          className="bg-gradient-to-r from-green-500 to-green-600 text-white"
                        >
                          Add Item
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => {
                            setNewItem({ name: '', price: '', description: '', image: null });
                            setShowAddItem(false);
                          }}
                        >
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Items List */}
                {formData.items.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Plus className="h-8 w-8 text-white" />
                    </div>
                    <p className="text-lg font-light text-black/70 mb-2">No items yet</p>
                    <p className="text-sm text-black/50">Add items to your dream list to get started</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {formData.items.map((item) => (
                      <Card key={item.id} className="bg-white/60 border-blue-200/50">
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <img 
                              src={item.image} 
                              alt={item.name}
                              className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <h4 className="font-medium text-black truncate">
                                {item.name}
                              </h4>
                              <p className="text-sm text-black/70">
                                ${item.price}
                              </p>
                              {item.description && (
                                <p className="text-xs text-black/50 mt-1 truncate">
                                  {item.description}
                                </p>
                              )}
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              onClick={() => removeItem(item.id)}
                              className="rounded-full p-2 text-red-500 hover:text-red-700 hover:bg-red-100/50"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex justify-center pt-6">
              <Button
                type="submit"
                disabled={loading || !formData.title || formData.items.length === 0}
                className="gap-3 px-8 py-4 rounded-full font-medium shadow-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0 transition-all duration-500 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Creating Dream List...
                  </>
                ) : (
                  <>
                    <DollarSign className="h-5 w-5" />
                    Create Dream List (${totalValue.toLocaleString()})
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DreamListCreator;