import AsyncStorage from '@react-native-async-storage/async-storage';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const payments = [
  { id: '1', type: 'Rent', amount: '$1,200', status: 'Paid', date: 'Sep 1, 2025' },
  { id: '2', type: 'Late Fee', amount: '$50', status: 'Unpaid', date: 'Sep 5, 2025' },
];

const requests = [
  { id: '1', issue: 'Leaky faucet', status: 'Pending' },
  { id: '2', issue: 'Broken heater', status: 'In Progress' },
];

export default function TenantDashboard({ navigation }: any) {
  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['rememberMe', 'email', 'role']);
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏠 Tenant Dashboard</Text>

      <Text style={styles.sectionTitle}>💵 Payments</Text>
      <FlatList
        data={payments}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.item}>{item.type}: {item.amount}</Text>
            <Text style={styles.status}>Status: {item.status} • {item.date}</Text>
          </View>
        )}
      />

      <Text style={styles.sectionTitle}>🛠️ Maintenance Requests</Text>
      <FlatList
        data={requests}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.item}>{item.issue}</Text>
            <Text style={styles.status}>Status: {item.status}</Text>
          </View>
        )}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f5f5' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 10, marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 12, elevation: 2 },
  item: { fontSize: 16, fontWeight: '600', color: '#222' },
  status: { fontSize: 14, color: 'gray' },
  button: { backgroundColor: '#ef4444', padding: 12, borderRadius: 8, marginTop: 20, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});

