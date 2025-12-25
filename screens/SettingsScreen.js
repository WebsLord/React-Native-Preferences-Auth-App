// screens/SettingsScreen.js

import { View, Text, StyleSheet, Switch } from 'react-native';
// Import our custom hook
// Özel hook'umuzu içe aktar
import { useTheme } from '../hooks/useTheme';

export default function SettingsScreen() {
  // Use the hook to get current theme and toggle function
  // Mevcut temayı ve geçiş fonksiyonunu almak için hook'u kullan
  const { theme, toggleTheme } = useTheme();

  // Define dynamic styles based on theme
  // Temaya dayalı dinamik stilleri tanımla
  const isDark = theme === 'dark';
  const backgroundColor = isDark ? '#1F1F1F' : '#FFFFFF';
  const textColor = isDark ? '#FFFFFF' : '#000000';

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.text, { color: textColor }]}>
        Current Theme: {theme.toUpperCase()}
      </Text>
      
      <View style={styles.switchContainer}>
        <Text style={[styles.label, { color: textColor }]}>Dark Mode</Text>
        {/* Switch to toggle theme */}
        {/* Temayı değiştirmek için anahtar */}
        <Switch 
          value={isDark} 
          onValueChange={toggleTheme}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  label: {
    fontSize: 18,
  },
});