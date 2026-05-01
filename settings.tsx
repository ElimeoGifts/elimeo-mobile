import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/stores/authStore';

export default function SettingsScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', onPress: () => {} },
      {
        text: 'Logout',
        onPress: async () => {
          await logout();
          router.replace('/(auth)');
        },
      },
    ]);
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <View className="p-4">
        {/* Header */}
        <Text className="text-3xl font-bold text-gray-900 mb-6">Settings</Text>

        {/* User Info */}
        <View className="bg-white rounded-lg p-4 shadow-sm mb-4">
          <Text className="text-sm text-gray-600 mb-1">Logged in as</Text>
          <Text className="text-lg font-bold text-gray-900">{user?.name || 'User'}</Text>
          <Text className="text-sm text-gray-500 mt-2">
            Role: {user?.role === 'admin' ? 'Administrator' : 'Employee'}
          </Text>
        </View>

        {/* Dark Mode */}
        <View className="bg-white rounded-lg p-4 shadow-sm mb-4 flex-row justify-between items-center">
          <View>
            <Text className="text-gray-900 font-semibold">Dark Mode</Text>
            <Text className="text-sm text-gray-600 mt-1">Enable dark theme</Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#d1d5db', true: '#dc2626' }}
            thumbColor={darkMode ? '#fca5a5' : '#f3f4f6'}
          />
        </View>

        {/* Logout */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-600 rounded-lg p-4 mt-8"
        >
          <Text className="text-white text-center font-bold text-lg">Logout</Text>
        </TouchableOpacity>

        {/* App Info */}
        <View className="mt-8 p-4 bg-blue-50 rounded-lg">
          <Text className="text-sm text-blue-900 font-bold mb-2">Elimeo Gifts Manager</Text>
          <Text className="text-xs text-blue-800 mb-2">Version 1.0.0</Text>
          <Text className="text-xs text-blue-800">
            Offline-capable mobile app for managing gifts business with cloud sync support.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
