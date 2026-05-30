import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

type UserRole = 'admin' | 'common';

const LoginScreen = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const { login } = useAuth();

  const handleLogin = () => {
    if (!selectedRole) {
      Alert.alert('Error', 'Por favor selecciona un rol');
      return;
    }
    login(selectedRole);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selecciona tu Rol</Text>

      <TouchableOpacity
        style={[styles.roleButton, selectedRole === 'admin' && styles.selected]}
        onPress={() => setSelectedRole('admin')}
      >
        <Text style={styles.roleText}> Admin</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.roleButton, selectedRole === 'common' && styles.selected]}
        onPress={() => setSelectedRole('common')}
      >
        <Text style={styles.roleText}> Common</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Ingresar</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
    color: '#333',
  },
  roleButton: {
    backgroundColor: 'white',
    padding: 20,
    marginVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  selected: {
    borderColor: '#007AFF',
    backgroundColor: '#E3F2FF',
  },
  roleText: {
    fontSize: 20,
    fontWeight: '600',
  },
  loginButton: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    marginTop: 30,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default LoginScreen;