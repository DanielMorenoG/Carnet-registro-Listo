import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';
import Navegacion from './src/Navigation/Navegacion';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <Navegacion />
      </AuthProvider>
    </SafeAreaProvider>
  );
}
