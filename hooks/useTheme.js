// hooks/useTheme.js

import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useTheme() {
  // State to hold the current theme ('light' or 'dark')
  // Mevcut temayı tutacak state ('light' veya 'dark')
  const [theme, setTheme] = useState('light');

  // Load saved theme from storage on mount
  // Bileşen yüklendiğinde kayıtlı temayı depolamadan yükle
  useEffect(() => {
    AsyncStorage.getItem('theme').then(stored => {
      if (stored) setTheme(stored);
    });
  }, []);

  // Function to toggle between light and dark
  // Açık ve koyu mod arasında geçiş yapacak fonksiyon
  const toggleTheme = async () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    // Save the new preference
    // Yeni tercihi kaydet
    await AsyncStorage.setItem('theme', nextTheme);
  };

  // Return the state and the toggle function
  // State'i ve geçiş fonksiyonunu döndür
  return { theme, toggleTheme };
}