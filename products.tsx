import { View, Text, ScrollView } from 'react-native';

export default function ProductsScreen() {
  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <View className="p-4">
        <Text className="text-3xl font-bold text-gray-900">Products</Text>
        <Text className="text-gray-600 mt-2">Product management coming soon</Text>
      </View>
    </ScrollView>
  );
}
