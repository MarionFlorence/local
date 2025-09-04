import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Alert,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { MMKV } from 'react-native-mmkv';
import { router } from 'expo-router';

// Initialize MMKV storage
const storage = new MMKV();

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:8001';

interface User {
  id: string;
  email: string;
  username: string;
  full_name: string;
  avatar_base64?: string;
  subscription_tier: string;
  language: string;
  theme: string;
  created_at: string;
  updated_at: string;
}

interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export default function Index() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [language, setLanguage] = useState('en');
  const [theme, setTheme] = useState('yellow');
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      const userData = await AsyncStorage.getItem('user_data');
      
      if (token && userData) {
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.log('Auth check error:', error);
    }
  };

  const handleAuth = async () => {
    if (loading) return;
    
    setLoading(true);
    
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin 
        ? { email, password }
        : { email, password, username, full_name: fullName, language, theme };

      console.log('Making request to:', `${BACKEND_URL}${endpoint}`);
      
      const response = await axios.post<AuthResponse>(`${BACKEND_URL}${endpoint}`, payload);
      
      // Store auth data
      await AsyncStorage.setItem('auth_token', response.data.access_token);
      await AsyncStorage.setItem('user_data', JSON.stringify(response.data.user));
      
      setUser(response.data.user);
      setIsAuthenticated(true);
      
      Alert.alert(
        'Success!', 
        isLogin ? 'Welcome back!' : 'Account created successfully!',
        [{ text: 'OK' }]
      );
      
    } catch (error: any) {
      console.error('Auth error:', error);
      let errorMessage = 'Something went wrong. Please try again.';
      
      if (error.response?.data?.detail) {
        errorMessage = error.response.data.detail;
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      Alert.alert('Error', errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('user_data');
      setUser(null);
      setIsAuthenticated(false);
      setEmail('');
      setPassword('');
      setUsername('');
      setFullName('');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getThemeColors = () => {
    if (user?.theme === 'matcha') {
      return {
        primary: '#7BA05B',
        secondary: '#9BC578',
        background: '#F0F4EC',
        glass: 'rgba(155, 197, 120, 0.1)',
        text: '#2D4A22',
        accent: '#5C8A3F'
      };
    }
    // Default yellow theme
    return {
      primary: '#FFD700',
      secondary: '#FFEB3B',
      background: '#FFFBEC',
      glass: 'rgba(255, 235, 59, 0.1)',
      text: '#333333',
      accent: '#FFA500'
    };
  };

  const colors = getThemeColors();

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    backgroundGradient: {
      position: 'absolute',
      left: 0,
      right: 0,
      top: 0,
      bottom: 0,
    },
    safeArea: {
      flex: 1,
    },
    scrollContainer: {
      flexGrow: 1,
      justifyContent: 'center',
      padding: 20,
    },
    logoContainer: {
      alignItems: 'center',
      marginBottom: 40,
    },
    logoText: {
      fontSize: 48,
      fontWeight: 'bold',
      color: colors.text,
      textShadowColor: colors.primary,
      textShadowOffset: { width: 2, height: 2 },
      textShadowRadius: 8,
      marginBottom: 8,
    },
    tagline: {
      fontSize: 16,
      color: colors.text,
      opacity: 0.8,
      textAlign: 'center',
    },
    glassCard: {
      borderRadius: 24,
      padding: 24,
      marginVertical: 16,
      borderWidth: 1,
      borderColor: `${colors.primary}40`,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 24,
      elevation: 8,
    },
    title: {
      fontSize: 28,
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 24,
      textShadowColor: colors.primary,
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 4,
    },
    inputContainer: {
      marginBottom: 16,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 8,
    },
    input: {
      borderRadius: 16,
      padding: 16,
      fontSize: 16,
      borderWidth: 1,
      borderColor: `${colors.primary}40`,
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      color: colors.text,
    },
    themeSelector: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 16,
    },
    themeOption: {
      flex: 1,
      padding: 12,
      borderRadius: 12,
      marginHorizontal: 4,
      alignItems: 'center',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    themeOptionSelected: {
      borderColor: colors.primary,
    },
    themeOptionText: {
      fontSize: 14,
      fontWeight: '600',
      color: colors.text,
    },
    primaryButton: {
      borderRadius: 16,
      padding: 18,
      alignItems: 'center',
      marginVertical: 8,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    primaryButtonText: {
      fontSize: 18,
      fontWeight: 'bold',
      color: 'white',
      textShadowColor: 'rgba(0,0,0,0.3)',
      textShadowOffset: { width: 1, height: 1 },
      textShadowRadius: 2,
    },
    secondaryButton: {
      padding: 16,
      alignItems: 'center',
      marginVertical: 8,
    },
    secondaryButtonText: {
      fontSize: 16,
      color: colors.text,
      fontWeight: '600',
    },
    loadingText: {
      fontSize: 16,
      color: colors.text,
      textAlign: 'center',
      marginTop: 16,
    },
    welcomeContainer: {
      alignItems: 'center',
    },
    welcomeText: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
      textAlign: 'center',
      marginBottom: 16,
    },
    userInfo: {
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderRadius: 16,
      padding: 20,
      marginVertical: 16,
    },
    userInfoText: {
      fontSize: 16,
      color: colors.text,
      marginBottom: 8,
    },
    actionButton: {
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      marginVertical: 8,
      borderWidth: 2,
      borderColor: colors.primary,
    },
    actionButtonText: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
  });

  if (isAuthenticated && user) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
        <LinearGradient
          colors={[colors.background, colors.primary + '20', colors.background]}
          style={styles.backgroundGradient}
        />
        
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>WishLoop</Text>
            <Text style={styles.tagline}>
              {user.language === 'uk' ? 'Соціальна платформа бажань' : 'Social Wishlist Platform'}
            </Text>
          </View>

          <BlurView intensity={80} tint="light" style={styles.glassCard}>
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>
                {user.language === 'uk' ? `Вітаємо, ${user.full_name}!` : `Welcome, ${user.full_name}!`}
              </Text>
              
              <View style={styles.userInfo}>
                <Text style={styles.userInfoText}>
                  📧 Email: {user.email}
                </Text>
                <Text style={styles.userInfoText}>
                  👤 Username: @{user.username}
                </Text>
                <Text style={styles.userInfoText}>
                  💎 Plan: {user.subscription_tier === 'dreamer' ? 
                    (user.language === 'uk' ? 'Мрійник' : 'Dreamer') : 
                    (user.language === 'uk' ? 'Магіція' : 'Magition')}
                </Text>
                <Text style={styles.userInfoText}>
                  🎨 Theme: {user.theme === 'yellow' ? 
                    (user.language === 'uk' ? 'Жовтий' : 'Yellow') : 
                    (user.language === 'uk' ? 'Матча' : 'Matcha')}
                </Text>
                <Text style={styles.userInfoText}>
                  🌍 Language: {user.language === 'en' ? 'English' : 'Українська'}
                </Text>
              </View>

              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: colors.glass }]}
                onPress={() => {/* TODO: Navigate to wishlists */}}
              >
                <Text style={styles.actionButtonText}>
                  {user.language === 'uk' ? '📋 Мої списки бажань' : '📋 My Wishlists'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: colors.glass }]}
                onPress={() => {/* TODO: Navigate to create wishlist */}}
              >
                <Text style={styles.actionButtonText}>
                  {user.language === 'uk' ? '➕ Створити список' : '➕ Create Wishlist'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.actionButton, { backgroundColor: colors.glass }]}
                onPress={() => {/* TODO: Navigate to profile */}}
              >
                <Text style={styles.actionButtonText}>
                  {user.language === 'uk' ? '⚙️ Налаштування профілю' : '⚙️ Profile Settings'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.secondaryButton]}
                onPress={handleLogout}
              >
                <Text style={[styles.secondaryButtonText, { color: colors.accent }]}>
                  {user.language === 'uk' ? 'Вийти з акаунту' : 'Sign Out'}
                </Text>
              </TouchableOpacity>
            </View>
          </BlurView>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <LinearGradient
        colors={[colors.background, colors.primary + '20', colors.background]}
        style={styles.backgroundGradient}
      />
      
      <KeyboardAvoidingView 
        style={styles.safeArea}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoText}>WishLoop</Text>
            <Text style={styles.tagline}>
              {language === 'uk' ? 'Соціальна платформа бажань' : 'Social Wishlist Platform'}
            </Text>
          </View>

          <BlurView intensity={80} tint="light" style={styles.glassCard}>
            <Text style={styles.title}>
              {isLogin 
                ? (language === 'uk' ? 'Увійти' : 'Sign In')
                : (language === 'uk' ? 'Створити акаунт' : 'Create Account')
              }
            </Text>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>
                {language === 'uk' ? 'Електронна пошта' : 'Email'}
              </Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder={language === 'uk' ? 'ваша@пошта.com' : 'your@email.com'}
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
              />
            </View>

            {!isLogin && (
              <>
                <View style={styles.inputContainer}>
                  <Text style={styles.label}>
                    {language === 'uk' ? "Ім'я користувача" : 'Username'}
                  </Text>
                  <TextInput
                    style={styles.input}
                    value={username}
                    onChangeText={setUsername}
                    placeholder={language === 'uk' ? 'ваше_імя' : 'your_username'}
                    autoCapitalize="none"
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>
                    {language === 'uk' ? "Повне ім'я" : 'Full Name'}
                  </Text>
                  <TextInput
                    style={styles.input}
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder={language === 'uk' ? "Ваше повне ім'я" : 'Your Full Name'}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>
                    {language === 'uk' ? 'Мова' : 'Language'}
                  </Text>
                  <View style={styles.themeSelector}>
                    <TouchableOpacity
                      style={[
                        styles.themeOption,
                        language === 'en' && styles.themeOptionSelected,
                      ]}
                      onPress={() => setLanguage('en')}
                    >
                      <Text style={styles.themeOptionText}>🇺🇸 English</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.themeOption,
                        language === 'uk' && styles.themeOptionSelected,
                      ]}
                      onPress={() => setLanguage('uk')}
                    >
                      <Text style={styles.themeOptionText}>🇺🇦 Українська</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>
                    {language === 'uk' ? 'Тема' : 'Theme'}
                  </Text>
                  <View style={styles.themeSelector}>
                    <TouchableOpacity
                      style={[
                        styles.themeOption,
                        { backgroundColor: '#FFD700' + '20' },
                        theme === 'yellow' && styles.themeOptionSelected,
                      ]}
                      onPress={() => setTheme('yellow')}
                    >
                      <Text style={styles.themeOptionText}>
                        ☀️ {language === 'uk' ? 'Жовтий' : 'Yellow'}
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.themeOption,
                        { backgroundColor: '#7BA05B' + '20' },
                        theme === 'matcha' && styles.themeOptionSelected,
                      ]}
                      onPress={() => setTheme('matcha')}
                    >
                      <Text style={styles.themeOptionText}>
                        🍃 {language === 'uk' ? 'Матча' : 'Matcha'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </>
            )}

            <View style={styles.inputContainer}>
              <Text style={styles.label}>
                {language === 'uk' ? 'Пароль' : 'Password'}
              </Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder={language === 'uk' ? 'Ваш пароль' : 'Your password'}
                secureTextEntry
                autoComplete="password"
              />
            </View>

            <LinearGradient
              colors={[colors.primary, colors.accent]}
              style={styles.primaryButton}
            >
              <TouchableOpacity
                style={{ width: '100%', alignItems: 'center' }}
                onPress={handleAuth}
                disabled={loading}
              >
                <Text style={styles.primaryButtonText}>
                  {loading 
                    ? (language === 'uk' ? 'Завантаження...' : 'Loading...') 
                    : isLogin 
                      ? (language === 'uk' ? 'Увійти' : 'Sign In')
                      : (language === 'uk' ? 'Створити акаунт' : 'Create Account')
                  }
                </Text>
              </TouchableOpacity>
            </LinearGradient>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => setIsLogin(!isLogin)}
            >
              <Text style={styles.secondaryButtonText}>
                {isLogin
                  ? (language === 'uk' 
                      ? "Немає акаунту? Створити акаунт" 
                      : "Don't have an account? Sign Up"
                    )
                  : (language === 'uk' 
                      ? "Вже маєте акаунт? Увійти" 
                      : "Already have an account? Sign In"
                    )
                }
              </Text>
            </TouchableOpacity>
          </BlurView>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}