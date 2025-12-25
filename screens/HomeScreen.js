// screens/HomeScreen.js

import { View, Text, StyleSheet } from 'react-native';

// We access the parameters passed during navigation via the 'route' prop
// Navigasyon sırasında gönderilen parametrelere 'route' prop'u üzerinden erişiriz
export default function HomeScreen({ route }) {
  // Extract username from params (with a fallback just in case)
  // Parametrelerden kullanıcı adını çıkar (her ihtimale karşı yedek değer ile)
  const { username } = route.params || { username: 'Guest' };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome, {username}!</Text>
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
  },
});