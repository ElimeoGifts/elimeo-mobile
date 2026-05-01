import { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useAuthStore } from '../../src/stores/authStore';
import { useBusinessStore } from '../../src/stores/businessStore';

export default function AdminDashboardScreen() {
  const user = useAuthStore((state) => state.user);
  const { orders, products, fetchOrders, fetchProducts } = useBusinessStore();
  const [stats, setStats] = useState({
    totalSales: 0,
    totalOrders: 0,
    totalCustomers: 0,
    lowStockCount: 0,
  });

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      try {
        await fetchOrders(user.id);
        await fetchProducts(user.id);
      } catch (error) {
        Alert.alert('Error', 'Failed to load dashboard data');
      }
    };

    loadData();
  }, [user]);

  useEffect(() => {
    const totalSales = orders.reduce((sum, order) => sum + order.total, 0);
    const lowStockCount = products.filter((p) => p.stock <= 2).length;

    setStats({
      totalSales,
      totalOrders: orders.length,
      totalCustomers: 0, // Will be calculated from customers
      lowStockCount,
    });
  }, [orders, products]);

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-rose-50 via-white to-amber-50">
      <View className="p-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-gray-900">Dashboard</Text>
          <Text className="text-gray-600">Welcome back, {user?.name || 'Admin'}</Text>
        </View>

        {/* Stats Grid */}
        <View className="flex-row flex-wrap gap-4 mb-6">
          {/* Total Sales */}
          <View className="flex-1 min-w-[45%] bg-white rounded-lg p-4 shadow-sm">
            <Text className="text-gray-600 text-sm mb-2">Total Sales</Text>
            <Text className="text-2xl font-bold text-rose-600">
              Rs. {stats.totalSales.toLocaleString()}
            </Text>
          </View>

          {/* Total Orders */}
          <View className="flex-1 min-w-[45%] bg-white rounded-lg p-4 shadow-sm">
            <Text className="text-gray-600 text-sm mb-2">Total Orders</Text>
            <Text className="text-2xl font-bold text-gray-900">{stats.totalOrders}</Text>
          </View>

          {/* Low Stock */}
          <View className="flex-1 min-w-[45%] bg-white rounded-lg p-4 shadow-sm">
            <Text className="text-gray-600 text-sm mb-2">Low Stock Items</Text>
            <Text className="text-2xl font-bold text-amber-600">{stats.lowStockCount}</Text>
          </View>

          {/* Total Products */}
          <View className="flex-1 min-w-[45%] bg-white rounded-lg p-4 shadow-sm">
            <Text className="text-gray-600 text-sm mb-2">Total Products</Text>
            <Text className="text-2xl font-bold text-blue-600">{products.length}</Text>
          </View>
        </View>

        {/* Recent Orders */}
        <View className="bg-white rounded-lg p-4 shadow-sm mb-6">
          <Text className="text-lg font-bold text-gray-900 mb-4">Recent Orders</Text>
          {orders.slice(0, 5).length > 0 ? (
            orders.slice(0, 5).map((order) => (
              <View key={order.id} className="pb-3 border-b border-gray-200 last:border-b-0">
                <View className="flex-row justify-between items-center">
                  <Text className="font-semibold text-gray-900">{order.orderId}</Text>
                  <Text className="text-rose-600 font-bold">Rs. {order.total.toLocaleString()}</Text>
                </View>
                <Text className="text-xs text-gray-500 mt-1">
                  {new Date(order.createdAt).toLocaleDateString()}
                </Text>
              </View>
            ))
          ) : (
            <Text className="text-gray-500 text-center py-4">No orders yet</Text>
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
