import { View, Text, ScrollView } from 'react-native';

export default function CustomersScreen() {
  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <View className="p-4">
        <Text className="text-3xl font-bold text-gray-900">Customers</Text>
        <Text className="text-gray-600 mt-2">Customer management coming soon</Text>
      </View>
    </ScrollView>
  );
}
