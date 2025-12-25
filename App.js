// App.js

// Import NavigationContainer to manage navigation tree
// Navigasyon ağacını yönetmek için NavigationContainer'ı içe aktar
import { NavigationContainer } from '@react-navigation/native';

// Import Stack Navigator for screen transitions
// Ekran geçişleri için Stack Navigator'ı içe aktar
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import our screens
// Ekranlarımızı içe aktar
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import SettingsScreen from './screens/SettingsScreen';

// Create the Stack Navigator instance
// Stack Navigator örneğini oluştur
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    // NavigationContainer must wrap the entire navigation structure
    // NavigationContainer tüm navigasyon yapısını sarmalamalıdır
    <NavigationContainer>
      
      {/* Define the navigator and screens */}
      {/* Navigatörü ve ekranları tanımla */}
      <Stack.Navigator>
        
        {/* Login Screen (Initial Screen) */}
        {/* Giriş Ekranı (Başlangıç Ekranı) */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
        />
        
        {/* Home Screen */}
        {/* Ana Sayfa */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
        />
        
        {/* Settings Screen */}
        {/* Ayarlar Ekranı */}
        <Stack.Screen 
          name="Settings" 
          component={SettingsScreen} 
        />
        
      </Stack.Navigator>
    </NavigationContainer>
  );
}