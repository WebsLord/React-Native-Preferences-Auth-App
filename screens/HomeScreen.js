// screens/HomeScreen.js

import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function HomeScreen({ navigation }) {
  // Get user and logout function from context
  // Context'ten kullanıcı ve çıkış fonksiyonunu al
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    // Navigate back to Login screen
    // Login ekranına geri dön
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      {/* Access user data from global state */}
      {/* Global state'ten kullanıcı verisine eriş */}
      <Text style={styles.title}>Welcome, {user?.username}!</Text>
      
      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#FF3B30', // Red for logout
    padding: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});