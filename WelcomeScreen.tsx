import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function WelcomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />
        <Text style={styles.appName}>Wordly</Text>
      </View>

      <Text style={styles.title}>Welcome to Wordly!</Text>
      <Text style={styles.subtitle}>Your smart dictionary companion.</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Main' as never)}
      >
        <Text style={styles.buttonText}>Let’s Go</Text>
      </TouchableOpacity>

      <Text style={styles.footerText}>Made with 💙 by Kayla</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    alignItems: 'center', 
    justifyContent: 'center',
    paddingHorizontal: 30 
  },
  logoContainer: { 
    alignItems: 'center',
    marginBottom: 40 
  },
  logo: { 
    width: 100, 
    height: 100, 
    resizeMode: 'contain' 
  },
  appName: { 
    fontSize: 24, 
    fontWeight: '700', 
    color: '#3b82f6', 
    marginTop: 10 
  },
  title: { 
    fontSize: 22, 
    fontWeight: '600', 
    marginBottom: 5 
  },
  subtitle: { 
    fontSize: 16, 
    color: '#666', 
    textAlign: 'center', 
    marginBottom: 40 
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 30,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  footerText: { 
    position: 'absolute', 
    bottom: 30, 
    color: '#999' 
  }
});
