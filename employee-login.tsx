import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter, Link } from 'expo-router';
import { useAuthStore } from '../../src/stores/authStore';

export default function EmployeeLoginScreen() {
  const router = useRouter();
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const loginAsEmployee = useAuthStore((state) => state.loginAsEmployee);

  const handleLogin = async () => {
    if (!employeeId || !password) {
      Alert.alert('Error', 'Please enter both Employee ID and Password');
      return;
    }

    setLoading(true);
    try {
      await loginAsEmployee(employeeId, password);
      router.replace('/(app)/employee-dashboard');
    } catch (error) {
      Alert.alert('Login Failed', error instanceof Error ? error.message : 'Invalid credentials');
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
          <Text className="text-sm text-gray-500 mt-2">Employee Portal</Text>
        </View>

        {/* Login Form */}
        <View className="w-full bg-white rounded-2xl p-6 shadow-sm">
          <Text className="text-2xl font-bold text-gray-900 mb-6">Employee Login</Text>

          {/* Employee ID Input */}
          <View className="mb-4">
            <Text className="text-sm font-medium text-gray-700 mb-2">Employee ID</Text>
            <TextInput
              placeholder="Enter your employee ID"
              value={employeeId}
              onChangeText={setEmployeeId}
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
              {loading ? 'Logging in...' : 'Login as Employee'}
            </Text>
          </TouchableOpacity>

          {/* Admin Login Link */}
          <View className="mt-6 pt-6 border-t border-gray-200">
            <Text className="text-center text-gray-600 mb-3">Are you an admin?</Text>
            <Link href="/(auth)" asChild>
              <TouchableOpacity className="py-2">
                <Text className="text-center text-rose-600 font-semibold">Login as Admin</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>

        {/* Info */}
        <View className="mt-8 p-4 bg-amber-50 rounded-lg w-full">
          <Text className="text-sm text-amber-900 font-semibold mb-2">Contact Your Admin</Text>
          <Text className="text-xs text-amber-800">
            If you don't have an Employee ID or password, please contact your admin to create your account.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}
