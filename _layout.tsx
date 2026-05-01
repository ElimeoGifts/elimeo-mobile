import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { initializeDatabase } from '../src/db/database';
import { useAuthStore } from '../src/stores/authStore';

export default function RootLayout() {
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    // Initialize database on app start
    initializeDatabase().catch((error) => {
      console.error('Failed to initialize database:', error);
    });
  }, []);

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {!user ? (
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      ) : (
        <Stack.Screen name="(app)" options={{ headerShown: false }} />
      )}
    </Stack>
  );
}
