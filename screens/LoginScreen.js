import { View, Text, StyleSheet } from 'react-native';

export default function LoginScreen() {
  return (
    <View style={styles.container}>
      {/* Placeholder text for now */}
      {/* Şimdilik yer tutucu metin */}
      <Text>Login Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // Center content vertically and horizontally
    // İçeriği dikey ve yatay olarak ortala
    justifyContent: 'center',
    alignItems: 'center',
  },
});