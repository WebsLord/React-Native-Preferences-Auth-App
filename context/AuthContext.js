// context/AuthContext.js

import { createContext, useContext, useState } from 'react';

// 1. Create the Context object (The "Announcement Board")
// 1. Context nesnesini oluştur ("Duyuru Panosu")
const AuthContext = createContext(undefined);

// 2. Create the Provider component (The "Announcer")
// 2. Provider bileşenini oluştur ("Duyurucu")
export function AuthProvider({ children }) {
  // Global state to store the user object
  // Kullanıcı nesnesini saklamak için global state
  const [user, setUser] = useState(null);

  // Function to handle login
  // Giriş işlemini yönetecek fonksiyon
  const login = (username) => {
    setUser({ username });
  };

  // Function to handle logout
  // Çıkış işlemini yönetecek fonksiyon
  const logout = () => {
    setUser(null);
  };

  return (
    // Share values with all children components
    // Değerleri tüm alt bileşenlerle paylaş
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 3. Create a custom hook for easy access (The "Listener")
// 3. Kolay erişim için özel bir hook oluştur ("Dinleyici")
export function useAuth() {
  const context = useContext(AuthContext);
  
  // Safety check: Ensure hook is used within a Provider
  // Güvenlik kontrolü: Hook'un bir Provider içinde kullanıldığından emin ol
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  
  return context;
}