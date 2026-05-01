import { useEffect, useState } from 'react';
import { View, Text, ScrollView, Alert } from 'react-native';
import { useAuthStore } from '../../src/stores/authStore';
import { useBusinessStore } from '../../src/stores/businessStore';

export default function EmployeeDashboardScreen() {
  const user = useAuthStore((state) => state.user);
  const { products, getTodayOrders, fetchProducts } = useBusinessStore();
  const [todayOrders, setTodayOrders] = useState<any[]>([]);
  const [stats, setStats] = useState({
    todayOrderCount: 0,
    lowStockCount: 0,
  });

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        await fetchProducts(user.id);
        const orders = await getTodayOrders(user.id);
        setTodayOrders(orders);
      } catch (error) {
        Alert.alert('Error', 'Failed to load dashboard data');
      }
    };

    loadData();
  }, [user]);

  useEffect(() => {
    const lowStockCount = products.filter((p) => p.stock <= 2).length;
    setStats({
      todayOrderCount: todayOrders.length,
      lowStockCount,
    });
  }, [todayOrders, products]);

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <View className="p-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-gray-900">Dashboard</Text>
          <Text className="text-gray-600">Welcome, {user?.name || 'Employee'}</Text>
        </View>

        {/* Stats */}
        <View className="flex-row flex-wrap gap-4 mb-6">
          {/* Today's Orders */}
          <View className="flex-1 min-w-[45%] bg-white rounded-lg p-4 shadow-sm">
            <Text className="text-gray-600 text-sm mb-2">Today's Orders</Text>
            <Text className="text-2xl font-bold text-rose-600">{stats.todayOrderCount}</Text>
          </View>

          {/* Stock Status */}
          <View className="flex-1 min-w-[45%] bg-white rounded-lg p-4 shadow-sm">
            <Text className="text-gray-600 text-sm mb-2">Available Products</Text>
            <Text className="text-2xl font-bold text-blue-600">{products.length}</Text>
          </View>
        </View>

        {/* Stock Levels */}
        <View className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Stock Levels</Text>
          {products.length > 0 ? (
            products.map((product) => (
              <View key={product.id} className="pb-3 border-b border-gray-200 last:border-b-0">
                <View className="flex-row justify-between items-center">
                  <Text className="font-semibold text-gray-900">{product.name}</Text>
                  <Text
                    className={`font-bold ${
                      product.stock <= 2 ? 'text-red-600' : 'text-green-600'
                    }`}
                  >
                    {product.stock} units
                  </Text>
                </View>
                <Text className="text-xs text-gray-500 mt-1">
                  Rs. {product.price.toLocaleString()} per unit
                </Text>
              </View>
            ))
          ) : (
            <Text className="text-gray-500 text-center py-4">No products available</Text>
          )}
        </View>

        {/* Today's Orders */}
        <View className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Today's Orders</Text>
          {todayOrders.length > 0 ? (
            todayOrders.map((order) => (
              <View key={order.id} className="pb-3 border-b border-gray-200 last:border-b-0">
                <View className="flex-row justify-between items-center">
                  <Text className="font-semibold text-gray-900">{order.orderId}</Text>
                  <Text className="text-rose-600 font-bold">Qty: {order.quantity}</Text>
                </View>
                <Text className="text-xs text-gray-500 mt-1">
                  {new Date(order.createdAt).toLocaleTimeString()}
                </Text>
              </View>
            ))
          ) : (
            <Text className="text-gray-500 text-center py-4">No orders today</Text>
          )}
        </View>

        {/* Low Stock Alert */}
        {stats.lowStockCount > 0 && (
          <View className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
            <Text className="text-amber-900 font-bold mb-2">⚠️ Low Stock Alert</Text>
            <Text className="text-amber-800 text-sm">
              {stats.lowStockCount} product{stats.lowStockCount !== 1 ? 's' : ''} have stock ≤ 2 units
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}
