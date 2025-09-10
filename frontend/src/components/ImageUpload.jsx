import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Upload, X, ImageIcon, Loader2 } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ImageUpload = ({ onImageUpload, currentImage, placeholder = "Додати фото" }) => {
  const { isSakuraMode } = useTheme();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleImageUpload = async (file) => {
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Будь ласка, оберіть файл зображення');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Розмір файлу повинен бути менше 5MB');
      return;
    }

    setUploading(true);

    try {
      // Convert to base64 for upload
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Data = e.target.result;
        
        try {
          const backendUrl = process.env.REACT_APP_BACKEND_URL || import.meta.env.REACT_APP_BACKEND_URL;
          const response = await fetch(`${backendUrl}/api/upload-image-base64`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              imageData: base64Data,
              filename: file.name
            }),
          });

          if (response.ok) {
            const result = await response.json();
            const fullImageUrl = `${backendUrl}${result.imageUrl}`;
            onImageUpload(fullImageUrl);
          } else {
            throw new Error('Помилка завантаження');
          }
        } catch (error) {
          console.error('Upload error:', error);
          alert('Помилка завантаження зображення');
        } finally {
          setUploading(false);
        }
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('File processing error:', error);
      alert('Помилка обробки файлу');
      setUploading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const removeImage = () => {
    onImageUpload('');
  };

  return (
    <div className="space-y-4">
      {currentImage ? (
        <div className="relative group">
          <img
            src={currentImage}
            alt="Завантажене зображення"
            className="w-full h-48 object-cover rounded-xl shadow-lg"
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
            <div className="flex gap-2">
              <Button
                onClick={() => fileInputRef.current?.click()}
                size="sm"
                className="bg-white/20 backdrop-blur-lg text-white hover:bg-white/30 border-0"
              >
                <Upload className="h-4 w-4 mr-1" />
                Змінити
              </Button>
              <Button
                onClick={removeImage}
                size="sm"
                variant="destructive"
                className="bg-red-500/80 backdrop-blur-lg text-white hover:bg-red-600/80 border-0"
              >
                <X className="h-4 w-4 mr-1" />
                Видалити
              </Button>
            </div>
          </div>
        </div>
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 ${
            dragOver
              ? isSakuraMode
                ? 'border-pink-400 bg-pink-50/50'
                : 'border-gray-400 bg-gray-50/50'
              : isSakuraMode
                ? 'border-pink-300 bg-pink-50/20 hover:border-pink-400 hover:bg-pink-50/40'
                : 'border-gray-300 bg-gray-50/20 hover:border-gray-400 hover:bg-gray-50/40'
          }`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-pink-500" />
              <p className="text-sm text-gray-600">Завантажуємо зображення...</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <ImageIcon className={`h-12 w-12 ${isSakuraMode ? 'text-pink-400' : 'text-gray-400'}`} />
              <div>
                <p className="text-lg font-medium text-gray-700">{placeholder}</p>
                <p className="text-sm text-gray-500 mt-1">
                  Перетягніть файл сюди або клікніть для вибору
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  JPG, PNG, GIF до 5MB
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
};

export default ImageUpload;