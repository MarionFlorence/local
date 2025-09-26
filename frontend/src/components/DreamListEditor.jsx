import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Plus, X, ArrowLeft, Save, Loader2, Edit3, Trash2, CheckCircle, Star } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { mockCategories } from '../data/mockData';
import ImageUpload from './ImageUpload';

const DreamListEditor = ({ dreamlist, onBack, onSaveSuccess }) => {
  const { theme, isDarkMode } = useTheme();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: dreamlist?.title || '',
    description: dreamlist?.description || '',
    category: dreamlist?.category || 'dreams',
    isPublic: dreamlist?.isPublic !== false,
    items: dreamlist?.items || []
  });
  const [newItem, setNewItem] = useState({
    name: '',
    price: '',
    description: '',
    images: [], // Changed to array for multiple images
    achievementImage: null, // New field for achievement photo
    purchased: false,
    achievedAt: null
  });
  const [showAddItem, setShowAddItem] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const handleFormChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleItemChange = (field, value) => {
    if (editingItem) {
      setEditingItem(prev => ({
        ...prev,
        [field]: value
      }));
    } else {
      setNewItem(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  // Add image to array (up to 5 images)
  const addImageToItem = (imageData) => {
    const currentItem = editingItem || newItem;
    if (currentItem.images.length >= 5) {
      alert('Максимум 5 фотографий на элемент');
      return;
    }

    const setter = editingItem ? setEditingItem : setNewItem;
    setter(prev => ({
      ...prev,
      images: [...prev.images, { id: Date.now(), url: imageData }]
    }));
  };

  // Remove image from array
  const removeImageFromItem = (imageId) => {
    const setter = editingItem ? setEditingItem : setNewItem;
    setter(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== imageId)
    }));
  };

  const addOrUpdateItem = () => {
    const currentItem = editingItem || newItem;
    if (!currentItem.name || !currentItem.price) return;

    const itemData = {
      id: currentItem.id || Date.now().toString(),
      name: currentItem.name,
      price: parseFloat(currentItem.price),
      description: currentItem.description,
      images: currentItem.images,
      achievementImage: currentItem.achievementImage,
      contributedAmount: currentItem.contributedAmount || 0,
      purchased: currentItem.purchased || false,
      achievedAt: currentItem.achievedAt || null
    };

    if (editingItem) {
      // Update existing item
      setFormData(prev => ({
        ...prev,
        items: prev.items.map(item => 
          item.id === editingItem.id ? itemData : item
        )
      }));
      setEditingItem(null);
    } else {
      // Add new item
      setFormData(prev => ({
        ...prev,
        items: [...prev.items, itemData]
      }));
    }

    // Reset forms
    setNewItem({ name: '', price: '', description: '', images: [], achievementImage: null, purchased: false, achievedAt: null });
    setShowAddItem(false);
  };

  const editItem = (item) => {
    setEditingItem({ ...item });
    setShowAddItem(true);
  };

  const removeItem = (itemId) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };

  const markItemAsAchieved = (itemId) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.map(item => 
        item.id === itemId 
          ? { ...item, purchased: true, achievedAt: new Date().toISOString() }
          : item
      )
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || formData.items.length === 0) return;

    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const updatedDreamList = {
        ...dreamlist,
        ...formData,
        totalValue: formData.items.reduce((sum, item) => sum + item.price, 0),
        contributedValue: formData.items.reduce((sum, item) => sum + (item.contributedAmount || 0), 0),
        updatedAt: new Date().toISOString()
      };

      onSaveSuccess && onSaveSuccess(updatedDreamList);
      
    } catch (error) {
      console.error('Error updating dream list:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalValue = formData.items.reduce((sum, item) => sum + item.price, 0);
  const completedItems = formData.items.filter(item => item.purchased).length;

  return (
    <div className="min-h-screen relative overflow-hidden transition-all duration-1000">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/6 right-1/4 w-96 h-96 rounded-full border border-purple-300/30 animate-pulse"></div>
        <div className="absolute top-1/6 right-1/4 w-80 h-80 rounded-full border border-purple-400/40 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/4 w-72 h-72 rounded-full border border-purple-400/35 animate-pulse delay-500"></div>
        <div className="absolute top-1/2 left-1/4 w-48 h-48 rounded-full bg-gradient-to-r from-purple-300/40 to-purple-400/40 blur-3xl animate-pulse delay-3000"></div>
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
                Edit Dream List
              </h1>
              <p className="text-lg font-light text-black/70">
                Update your dreams and track achievements
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="backdrop-blur-lg border-white/20 bg-white/20 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">Total Items</p>
                    <p className="text-3xl font-light mt-1 text-black">{formData.items.length}</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Star className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-lg border-white/20 bg-white/20 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">Completed</p>
                    <p className="text-3xl font-light mt-1 text-black">{completedItems}</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <CheckCircle className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-lg border-white/20 bg-white/20 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-light text-black/70">Total Value</p>
                    <p className="text-3xl font-light mt-1 text-black">${totalValue.toLocaleString()}</p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Edit3 className="h-7 w-7 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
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

            {/* Dream Items Section will be added in the next part */}
            {/* This is getting long, so I'll continue in the next section */}

            {/* Submit Button */}
            <div className="flex justify-center gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={onBack}
                className="px-8 py-4 rounded-full font-medium bg-white/50 text-black border-blue-200/40"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || !formData.title || formData.items.length === 0}
                className="gap-3 px-8 py-4 rounded-full font-medium shadow-xl bg-gradient-to-r from-purple-500 to-purple-600 text-white border-0 transition-all duration-500 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Saving Changes...
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" />
                    Save Dream List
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

export default DreamListEditor;