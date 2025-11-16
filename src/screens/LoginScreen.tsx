// src/screens/LoginScreen.tsx
import React, { useState, useEffect } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const getRegisteredEmail = async () => {
      const savedEmail = await AsyncStorage.getItem('userEmail');
      setRegisteredEmail(savedEmail);
    };
    getRegisteredEmail();
  }, []);

  const handleLogin = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter email');
      return;
    }
    if (email === registeredEmail) {
      Alert.alert('Success', 'Logged in!');
      navigation.navigate('Main' as never);
    } else {
      Alert.alert('Error', 'Email not found. Please register first.');
    }
  };

  const handlePasswordReset = () => {
    Alert.alert('Forgot Password', 'Reset password instructions sent to your email.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Back</Text>

      <TextInput
        placeholder="Enter email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Register' as never)}>
        <Text style={styles.switchText}>Don't have an account? Register now</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handlePasswordReset}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', paddingHorizontal: 30, backgroundColor: '#fff' },
  title: { textAlign: 'center', fontSize: 24, fontWeight: '700', color: '#3b82f6', marginBottom: 40 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 10, padding: 12, marginBottom: 12 },
  button: { backgroundColor: '#3b82f6', padding: 16, borderRadius: 25, marginTop: 20 },
  buttonText: { color: '#fff', textAlign: 'center', fontWeight: '700', fontSize: 16 },
  switchText: { marginTop: 15, textAlign: 'center', color: '#555', fontSize: 14 },
  forgotText: { marginTop: 10, textAlign: 'center', color: '#ef4444', fontSize: 14 },
});
