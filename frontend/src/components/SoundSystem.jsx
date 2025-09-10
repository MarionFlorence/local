import React, { createContext, useContext, useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Button } from './ui/button';

// Sound System Context
const SoundContext = createContext();

export const useSounds = () => {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error('useSounds must be used within a SoundProvider');
  }
  return context;
};

// Cosmic Sound Effects using Web Audio API
class CosmicSounds {
  constructor() {
    this.audioContext = null;
    this.sounds = new Map();
    this.enabled = true;
    this.volume = 0.3; // Default volume (30%)
    this.init();
  }

  async init() {
    try {
      // Initialize Web Audio Context
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      
      // Create cosmic sound effects
      this.createCosmicSounds();
    } catch (error) {
      console.log('Web Audio API not supported:', error);
    }
  }

  createCosmicSounds() {
    // Create different cosmic sounds using oscillators
    this.sounds.set('click', this.createSpaceChime.bind(this));
    this.sounds.set('hover', this.createSoftWhoosh.bind(this));
    this.sounds.set('success', this.createSuccessChime.bind(this));
    this.sounds.set('upload', this.createMagicSparkle.bind(this));
    this.sounds.set('transition', this.createEtherealWhoosh.bind(this));
    this.sounds.set('error', this.createSoftError.bind(this));
    this.sounds.set('ambient', this.createSpaceAmbient.bind(this));
  }

  // Soft space chime for clicks
  createSpaceChime() {
    if (!this.audioContext || !this.enabled) return;

    const duration = 0.3;
    const currentTime = this.audioContext.currentTime;

    // Create multiple oscillators for rich harmonic sound
    const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5 - celestial chord
    
    frequencies.forEach((freq, index) => {
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, currentTime);
      
      // Envelope: soft attack and decay
      gainNode.gain.setValueAtTime(0, currentTime);
      gainNode.gain.linearRampToValueAtTime(this.volume * 0.1 * (1 - index * 0.3), currentTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + duration);
      
      oscillator.start(currentTime);
      oscillator.stop(currentTime + duration);
    });
  }

  // Soft whoosh for hover effects
  createSoftWhoosh() {
    if (!this.audioContext || !this.enabled) return;

    const duration = 0.2;
    const currentTime = this.audioContext.currentTime;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(200, currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(400, currentTime + duration);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, currentTime);
    
    gainNode.gain.setValueAtTime(0, currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.05, currentTime + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + duration);
    
    oscillator.start(currentTime);
    oscillator.stop(currentTime + duration);
  }

  // Success chime - more magical
  createSuccessChime() {
    if (!this.audioContext || !this.enabled) return;

    const duration = 0.6;
    const currentTime = this.audioContext.currentTime;

    // Magical arpeggio
    const frequencies = [523.25, 659.25, 783.99, 1046.50]; // C5-E5-G5-C6
    
    frequencies.forEach((freq, index) => {
      const startTime = currentTime + index * 0.1;
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(freq, startTime);
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(this.volume * 0.15, startTime + 0.05);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.4);
    });
  }

  // Magic sparkle for photo uploads
  createMagicSparkle() {
    if (!this.audioContext || !this.enabled) return;

    const duration = 0.8;
    const currentTime = this.audioContext.currentTime;

    // Create sparkling effect with multiple high frequency tones
    for (let i = 0; i < 6; i++) {
      const startTime = currentTime + i * 0.1;
      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);
      
      oscillator.type = 'sine';
      const freq = 1500 + Math.random() * 1000; // Random high frequencies
      oscillator.frequency.setValueAtTime(freq, startTime);
      
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(this.volume * 0.08, startTime + 0.02);
      gainNode.gain.exponentialRampToValueAtTime(0.001, startTime + 0.3);
      
      oscillator.start(startTime);
      oscillator.stop(startTime + 0.3);
    }
  }

  // Ethereal whoosh for page transitions
  createEtherealWhoosh() {
    if (!this.audioContext || !this.enabled) return;

    const duration = 0.5;
    const currentTime = this.audioContext.currentTime;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    const filter = this.audioContext.createBiquadFilter();
    
    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(100, currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(600, currentTime + duration);
    
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(300, currentTime);
    filter.frequency.exponentialRampToValueAtTime(800, currentTime + duration);
    
    gainNode.gain.setValueAtTime(0, currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.1, currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + duration);
    
    oscillator.start(currentTime);
    oscillator.stop(currentTime + duration);
  }

  // Soft error sound
  createSoftError() {
    if (!this.audioContext || !this.enabled) return;

    const duration = 0.4;
    const currentTime = this.audioContext.currentTime;

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(this.audioContext.destination);
    
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(200, currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(150, currentTime + duration);
    
    gainNode.gain.setValueAtTime(0, currentTime);
    gainNode.gain.linearRampToValueAtTime(this.volume * 0.1, currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, currentTime + duration);
    
    oscillator.start(currentTime);
    oscillator.stop(currentTime + duration);
  }

  // Ambient space sound (continuous)
  createSpaceAmbient() {
    if (!this.audioContext || !this.enabled) return;

    // This would create a continuous ambient sound
    // For now, we'll skip continuous sounds to avoid being intrusive
    return;
  }

  play(soundName) {
    if (!this.enabled || !this.sounds.has(soundName)) return;
    
    try {
      // Resume audio context if suspended (required by browser policies)
      if (this.audioContext.state === 'suspended') {
        this.audioContext.resume();
      }
      
      this.sounds.get(soundName)();
    } catch (error) {
      console.log('Error playing sound:', error);
    }
  }

  setEnabled(enabled) {
    this.enabled = enabled;
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }
}

// Sound Provider Component
export const SoundProvider = ({ children }) => {
  const [soundSystem] = useState(() => new CosmicSounds());
  const [enabled, setEnabled] = useState(true);
  const [volume, setVolume] = useState(0.3);

  useEffect(() => {
    soundSystem.setEnabled(enabled);
  }, [enabled, soundSystem]);

  useEffect(() => {
    soundSystem.setVolume(volume);
  }, [volume, soundSystem]);

  const playSound = (soundName) => {
    soundSystem.play(soundName);
  };

  const toggleSound = () => {
    setEnabled(!enabled);
  };

  return (
    <SoundContext.Provider value={{
      playSound,
      enabled,
      toggleSound,
      volume,
      setVolume
    }}>
      {children}
    </SoundContext.Provider>
  );
};

// Sound Toggle Button Component
export const SoundToggle = () => {
  const { enabled, toggleSound } = useSounds();

  return (
    <Button
      onClick={toggleSound}
      variant="outline"
      size="sm"
      className="rounded-full backdrop-blur-lg shadow-lg transition-all duration-300 border-0 bg-white/20 hover:bg-white/30"
    >
      {enabled ? (
        <Volume2 className="h-4 w-4 text-gray-700" />
      ) : (
        <VolumeX className="h-4 w-4 text-gray-500" />
      )}
      <span className="hidden sm:inline ml-2 text-sm">
        {enabled ? 'Звук увімк.' : 'Звук вимк.'}
      </span>
    </Button>
  );
};

// Hook for easy sound integration
export const useCosmicSounds = () => {
  const { playSound } = useSounds();

  return {
    playClick: () => playSound('click'),
    playHover: () => playSound('hover'),
    playSuccess: () => playSound('success'),
    playUpload: () => playSound('upload'),
    playTransition: () => playSound('transition'),
    playError: () => playSound('error'),
  };
};

export { SoundProvider, SoundToggle, useCosmicSounds, useSounds };