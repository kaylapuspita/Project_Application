// src/screens/WelcomeScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <LinearGradient colors={['#3b82f6', '#60a5fa']} style={styles.container}>
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />

      <Text style={styles.title}>Wordly</Text>
      <Text style={styles.subtitle}>Your smart dictionary companion</Text>

      <TouchableOpacity
        style={styles.buttonPrimary}
        onPress={() => navigation.navigate('Login' as never)}
      >
        <Text style={styles.buttonTextPrimary}>Log In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.buttonSecondary}
        onPress={() => navigation.navigate('Register' as never)}
      >
        <Text style={styles.buttonTextSecondary}>Create an Account</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  logo: {
    width: width * 0.4,
    height: width * 0.4,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: { fontSize: 36, fontWeight: '800', color: '#fff', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#e0f2fe', marginBottom: 40, textAlign: 'center' },
  buttonPrimary: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    width: '80%',
    borderRadius: 25,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 5,
  },
  buttonTextPrimary: { color: '#3b82f6', fontWeight: '700', fontSize: 16 },
  buttonSecondary: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#fff',
    paddingVertical: 15,
    width: '80%',
    borderRadius: 25,
    alignItems: 'center',
  },
  buttonTextSecondary: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
