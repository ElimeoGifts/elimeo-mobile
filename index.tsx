import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useAuthStore } from '../../src/stores/authStore';

export default function AdminLoginScreen() {
  const router = useRouter();
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const initializeAdmin = useAuthStore((state) => state.initializeAdmin);

  const handleLogin = async () => {
    if (!adminId || !password) {
      Alert.alert('Error', 'Please enter both Admin ID and Password');
      return;
    }

    setLoading(true);
    try {
      // Initialize admin (in real app, this would verify with backend)
      await initializeAdmin({
        id: 1,
        openId: adminId,
        name: 'Admin User',
        email: `${adminId}@elimeo.com`,
        role: 'admin',
      });
      router.replace('/(app)/admin-dashboard');
    } catch (error) {
      Alert.alert('Login Failed', error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <View className="flex-1 justify-center items-center px-6 py-12">
        {/* Logo */}
        <View className="mb-8 items-center">
          <Text className="text-4xl font-bold text-rose-600 mb-2">Elimeo</Text>
          <Text className="text-lg text-gray-600">Gifts Manager</Text>
          <Text className="text-sm text-gray-500 mt-2">Made with love, just for you ❤️</Text>
        </View>

        {/* Login Form */}
        <View className="w-full bg-white rounded-2xl p-6 shadow-sm">
          <Text className="text-2xl font-bold text-gray-900 mb-6">Admin Login</Text>

          {/* Admin ID Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">Admin ID</Text>
            <TextInput
              placeholder="Enter your admin ID"
              value={adminId}
              onChangeText={setAdminId}
              editable={!loading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900"
              placeholderTextColor="#999"
            />
          </View>

          {/* Password Input */}
          <View className="mb-6">
            <Text className="text-sm font-medium text-gray-700 mb-2">Password</Text>
            <TextInput
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              editable={!loading}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg text-gray-900"
              placeholderTextColor="#999"
            />
          </View>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            className={`w-full py-3 rounded-lg ${loading ? 'bg-gray-400' : 'bg-rose-600'}`}
          >
            <Text className="text-white text-center font-semibold text-lg">
              {loading ? 'Logging in...' : 'Login as Admin'}
            </Text>
          </TouchableOpacity>

          {/* Employee Login Link */}
          <View className="mt-6 pt-6 border-t border-gray-200">
            <Text className="text-center text-gray-600 mb-3">Are you an employee?</Text>
            <Link href="/(auth)/employee-login" asChild>
              <TouchableOpacity className="py-2">
                <Text className="text-center text-rose-600 font-semibold">Login as Employee</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Demo Info */}
        <View className="mt-8 p-4 bg-blue-50 rounded-lg w-full">
          <Text className="text-sm text-blue-900 font-semibold mb-2">Demo Mode</Text>
          <Text className="text-xs text-blue-800">
            Use any Admin ID and password to log in. Your data will be stored locally on this device.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
