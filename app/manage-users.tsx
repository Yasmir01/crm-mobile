import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type User = {
  id: string;
  name: string;
  role: "Admin" | "Manager" | "Tenant";
};

export default function ManageUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState<User["role"]>("Tenant");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const stored = await AsyncStorage.getItem("crmUsers");
    if (stored) {
      setUsers(JSON.parse(stored));
    } else {
      const initialUsers: User[] = [
        { id: "1", name: "Alice Johnson", role: "Admin" },
        { id: "2", name: "Bob Smith", role: "Manager" },
        { id: "3", name: "Carla Perez", role: "Tenant" },
      ];
      setUsers(initialUsers);
      await AsyncStorage.setItem("crmUsers", JSON.stringify(initialUsers));
    }
  };

  const saveUsers = async (updated: User[]) => {
    setUsers(updated);
    await AsyncStorage.setItem("crmUsers", JSON.stringify(updated));
  };

  const logActivity = async (action: string, user: User) => {
    const newLog = {
      id: Date.now().toString(),
      action,
      user: user.name,
      role: user.role,
      time: new Date().toLocaleString(),
    };
    const stored = await AsyncStorage.getItem("crmActivityLog");
    const logs = stored ? JSON.parse(stored) : [];
    logs.unshift(newLog); // newest first
    await AsyncStorage.setItem("crmActivityLog", JSON.stringify(logs));
  };

  const addUser = async () => {
    if (!newName.trim()) return;
    const newUser: User = {
      id: Date.now().toString(),
      name: newName,
      role: newRole,
    };
    const updated = [...users, newUser];
    await saveUsers(updated);
    await logActivity("Added User", newUser);
    setNewName("");
    setNewRole("Tenant");
  };

  const removeUser = async (id: string) => {
    const user = users.find((u) => u.id === id);
    const updated = users.filter((u) => u.id !== id);
    await saveUsers(updated);
    if (user) {
      await logActivity("Removed User", user);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>👥 Manage Users</Text>

      {/* Add User Form */}
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Enter user name"
          placeholderTextColor="#999"
          value={newName}
          onChangeText={setNewName}
        />

        <View style={styles.roleButtons}>
          {["Admin", "Manager", "Tenant"].map((role) => (
            <TouchableOpacity
              key={role}
              style={[
                styles.roleButton,
                newRole === role && styles.activeRoleButton,
              ]}
              onPress={() => setNewRole(role as User["role"])}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  newRole === role && styles.activeRoleText,
                ]}
              >
                {role}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.addButton} onPress={addUser}>
          <Text style={styles.addButtonText}>➕ Add User</Text>
        </TouchableOpacity>
      </View>

      {/* Users List */}
      <FlatList
        data={users}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.userCard}>
            <Text style={styles.userName}>
              {item.name} - <Text style={styles.userRole}>{item.role}</Text>
            </Text>
            <TouchableOpacity onPress={() => removeUser(item.id)}>
              <Text style={styles.removeText}>❌ Remove</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#0d1117", padding: 20 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#61dafb",
    marginBottom: 20,
    textAlign: "center",
  },
  form: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: "#161b22",
    borderRadius: 8,
  },
  input: {
    backgroundColor: "#1f2937",
    color: "#fff",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  roleButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  roleButton: {
    flex: 1,
    padding: 10,
    marginHorizontal: 5,
    backgroundColor: "#1f2937",
    borderRadius: 6,
    alignItems: "center",
  },
  activeRoleButton: { backgroundColor: "#61dafb" },
  roleButtonText: { color: "#fff" },
  activeRoleText: { color: "#0d1117", fontWeight: "bold" },
  addButton: {
    backgroundColor: "#10b981",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonText: { color: "#fff", fontWeight: "bold" },
  userCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#161b22",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
  },
  userName: { color: "#fff", fontSize: 16 },
  userRole: { color: "#61dafb", fontWeight: "bold" },
  removeText: { color: "#ef4444", fontWeight: "bold" },
});


