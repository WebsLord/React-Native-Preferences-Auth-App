// context/AuthContext.js

import { createContext, useContext, useState, useEffect } from 'react';
// Import AsyncStorage for local storage
// Yerel depolama için AsyncStorage'ı içe aktar
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, ActivityIndicator } from 'react-native';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // State to track if we are checking local storage
  // Yerel depolamayı kontrol edip etmediğimizi izleyen state
  const [isLoading, setIsLoading] = useState(true);

  // Check for saved user when the app starts
  // Uygulama başladığında kayıtlı kullanıcıyı kontrol et
  useEffect(() => {
    const loadUserFromStorage = async () => {
      try {
        // Try to get the user data from storage
        // Depolamadan kullanıcı verisini almaya çalış
        const storedUser = await AsyncStorage.getItem('user');
        
        if (storedUser) {
          // If found, parse it and set to state
          // Bulunursa, ayrıştır ve state'e ata
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Failed to load user', error);
      } finally {
        // We are done checking, turn off loading
        // Kontrol bitti, yükleniyor durumunu kapat
        setIsLoading(false);
      }
    };

    loadUserFromStorage();
  }, []);

  const login = async (username) => {
    const userData = { username };
    setUser(userData);
    // Persist user data to storage
    // Kullanıcı verisini depolamaya kaydet
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error('Failed to save user', error);
    }
  };

  const logout = async () => {
    setUser(null);
    // Remove user data from storage
    // Kullanıcı verisini depolamadan sil
    try {
      await AsyncStorage.removeItem('user');
    } catch (error) {
      console.error('Failed to remove user', error);
    }
  };

  // Prevent flashing Login screen while loading
  // Yükleme sırasında Login ekranının yanıp sönmesini engelle
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}