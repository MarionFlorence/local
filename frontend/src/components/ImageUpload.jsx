import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Upload, X, ImageIcon, Loader2, Camera, Smartphone } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useCosmicSounds } from './SoundSystem';

const ImageUpload = ({ onImageUpload, currentImage, placeholder = "Додати фото" }) => {
  const { isSakuraMode } = useTheme();
  const { playClick, playHover, playSuccess, playUpload, playError } = useCosmicSounds();
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const fileInputRef = useRef(null);

  // Mobile vibration support
  const vibrate = (pattern = [50]) => {
    if (navigator.vibrate) {
      navigator.vibrate(pattern);
    }
  };

  const handleImageUpload = async (file) => {
    if (!file) return;

    // Play upload start sound
    playUpload();

    // Mobile vibration feedback
    vibrate([50, 50, 50]);

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Будь ласка, оберіть файл зображення');
      playError(); // Error sound
      vibrate([200]); // Error vibration
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Розмір файлу повинен бути менше 5MB');
      playError(); // Error sound
      vibrate([200]); // Error vibration
      return;
    }

    setUploading(true);

    try {
      // Convert to base64 and use directly (bypassing upload server issue)
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64Data = e.target.result;
        
        try {
          // Success vibration and sound
          vibrate([100, 50, 100]);
          playSuccess(); // Success sound
          onImageUpload(base64Data);
        } catch (error) {
          console.error('Image processing error:', error);
          alert('Помилка обробки зображення');
          playError(); // Error sound
          vibrate([200]); // Error vibration
        } finally {
          setUploading(false);
        }
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('File processing error:', error);
      alert('Помилка обробки файлу');
      playError(); // Error sound
      vibrate([200]); // Error vibration
      setUploading(false);
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  // Mobile touch events for better mobile drag&drop simulation
  const handleTouchStart = (e) => {
    setTouchActive(true);
    playHover(); // Hover sound for touch start
    vibrate([10]); // Light touch feedback
  };

  const handleTouchEnd = (e) => {
    setTouchActive(false);
    // If touch ended, open file picker
    if (e.target === e.currentTarget) {
      playClick(); // Click sound
      fileInputRef.current?.click();
    }
  };

  // Desktop drag events with sound
  const handleDragOver = (e) => {
    e.preventDefault();
    if (!dragOver) {
      setDragOver(true);
      playHover(); // Hover sound when starting drag
    }
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    playClick(); // Click sound on drop
    const file = e.dataTransfer.files[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  // Handle camera capture on mobile
  const handleCameraCapture = () => {
    playClick(); // Click sound
    // Check if device has camera
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      // For now, use file input with camera capture
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.capture = 'environment'; // Use rear camera
      input.onchange = (e) => {
        const file = e.target.files[0];
        if (file) {
          handleImageUpload(file);
        }
      };
      input.click();
    } else {
      // Fallback to regular file picker
      fileInputRef.current?.click();
    }
  };

  const removeImage = () => {
    playClick(); // Click sound
    vibrate([50]);
    onImageUpload('');
  };

  // Detect if we're on mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;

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
                onClick={() => {
                  playClick(); // Click sound
                  fileInputRef.current?.click();
                }}
                size="sm"
                className="bg-white/20 backdrop-blur-lg text-white hover:bg-white/30 border-0 touch-manipulation"
              >
                <Upload className="h-4 w-4 mr-1" />
                Змінити
              </Button>
              <Button
                onClick={removeImage}
                size="sm"
                variant="destructive"
                className="bg-red-500/80 backdrop-blur-lg text-white hover:bg-red-600/80 border-0 touch-manipulation"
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
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onClick={() => {
            playClick(); // Click sound
            fileInputRef.current?.click();
          }}
          className={`relative border-2 border-dashed rounded-xl p-6 md:p-8 text-center cursor-pointer transition-all duration-300 touch-manipulation select-none ${
            dragOver || touchActive
              ? isSakuraMode
                ? 'border-pink-400 bg-pink-50/70 scale-[1.02] shadow-lg'
                : 'border-gray-400 bg-gray-50/70 scale-[1.02] shadow-lg'
              : isSakuraMode
                ? 'border-pink-300 bg-pink-50/20 hover:border-pink-400 hover:bg-pink-50/40 active:scale-[0.98]'
                : 'border-gray-300 bg-gray-50/20 hover:border-gray-400 hover:bg-gray-50/40 active:scale-[0.98]'
          } ${isMobile ? 'min-h-[160px]' : 'min-h-[120px]'}`}
        >
          {uploading ? (
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-pink-500" />
              <p className="text-sm text-gray-600 font-medium">Завантажуємо зображення...</p>
              <div className="w-16 h-1 bg-gray-200 rounded overflow-hidden">
                <div className="w-full h-full bg-gradient-to-r from-pink-400 to-purple-500 animate-pulse"></div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3">
              <div className="relative">
                <ImageIcon className={`h-10 w-10 md:h-12 md:w-12 ${isSakuraMode ? 'text-pink-400' : 'text-gray-400'}`} />
                {isMobile && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Smartphone className="h-3 w-3 text-white" />
                  </div>
                )}
              </div>
              <div>
                <p className="text-base md:text-lg font-medium text-gray-700">{placeholder}</p>
                <p className="text-sm text-gray-500 mt-1">
                  {isMobile 
                    ? "Торкніться для вибору фото або камери"
                    : "Перетягніть файл сюди або клікніть для вибору"
                  }
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  JPG, PNG, GIF до 5MB
                </p>
              </div>
              
              {/* Mobile-specific camera button */}
              {isMobile && (
                <div className="flex gap-2 mt-2">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCameraCapture();
                    }}
                    size="sm"
                    className={`bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white border-0 touch-manipulation shadow-lg ${
                      isSakuraMode ? 'shadow-pink-200' : 'shadow-blue-200'
                    }`}
                  >
                    <Camera className="h-4 w-4 mr-1" />
                    Камера
                  </Button>
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      fileInputRef.current?.click();
                    }}
                    size="sm"
                    variant="outline"
                    className={`backdrop-blur-lg text-gray-600 hover:text-gray-900 touch-manipulation ${
                      isSakuraMode 
                        ? 'border-pink-200 hover:bg-pink-50' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <Upload className="h-4 w-4 mr-1" />
                    Галерея
                  </Button>
                </div>
              )}
            </div>
          )}
          
          {/* Visual feedback indicators */}
          {(dragOver || touchActive) && (
            <div className="absolute inset-0 pointer-events-none">
              <div className={`absolute inset-2 border-2 border-dashed rounded-lg animate-pulse ${
                isSakuraMode ? 'border-pink-500' : 'border-blue-500'
              }`}></div>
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