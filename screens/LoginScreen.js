// screens/LoginScreen.js

import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';

// We receive the 'navigation' prop automatically from the Stack Navigator
// Stack Navigator'dan 'navigation' prop'unu otomatik olarak alıyoruz
export default function LoginScreen({ navigation }) {
  // Local state to store the username input
  // Kullanıcı adı girişini saklamak için yerel state
  const [username, setUsername] = useState('');

  const handleLogin = () => {
    // Validation: Check if username is empty
    // Doğrulama: Kullanıcı adının boş olup olmadığını kontrol et
    if (!username.trim()) {
      Alert.alert('Error', 'Please enter a username');
      return;
    }

    // Navigate to Home screen and pass the username as a parameter
    // 'replace' prevents the user from going back to Login with the back button
    // Home ekranına git ve kullanıcı adını parametre olarak geçir
    // 'replace' kullanıcının geri tuşuyla Login ekranına dönmesini engeller
    navigation.replace('Home', { username });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      {/* Input field for username */}
      {/* Kullanıcı adı için giriş alanı */}
      <TextInput
        placeholder="Enter username"
        value={username}
        // Update state when text changes
        // Metin değiştiğinde state'i güncelle
        onChangeText={setUsername}
        style={styles.input}
      />

      {/* Login Button */}
      {/* Giriş Butonu */}
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});