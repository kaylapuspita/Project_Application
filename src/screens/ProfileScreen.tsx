import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as SecureStore from 'expo-secure-store';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation<any>();
  const [name, setName] = useState<string>('Your Name');
  const [email, setEmail] = useState<string>('example@gmail.com');
  const [about, setAbout] = useState<string>('Tell us about yourself...');
  const [language, setLanguage] = useState<string>('English');
  const [avatar, setAvatar] = useState<any>('https://cdn-icons-png.flaticon.com/512/149/149071.png');

  const languages = ['English', 'Indonesian', 'French', 'Spanish'];

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const storedName = await SecureStore.getItemAsync('userName');
        const storedEmail = await SecureStore.getItemAsync('userEmail');
        const storedAbout = await SecureStore.getItemAsync('userAbout');
        const storedLanguage = await SecureStore.getItemAsync('userLanguage');
        const storedAvatar = await SecureStore.getItemAsync('userAvatar');

        if (storedName) setName(storedName);
        if (storedEmail) setEmail(storedEmail);
        if (storedAbout) setAbout(storedAbout);
        if (storedLanguage) setLanguage(storedLanguage);
        if (storedAvatar) setAvatar(storedAvatar);
      } catch (error) {
        Alert.alert('Error', 'Failed to load user data.');
      }
    };
    loadUserData();
  }, []);

  const handleSave = async () => {
    try {
      await SecureStore.setItemAsync('userName', name);
      await SecureStore.setItemAsync('userEmail', email);
      await SecureStore.setItemAsync('userAbout', about);
      await SecureStore.setItemAsync('userLanguage', language);
      await SecureStore.setItemAsync('userAvatar', avatar);
      Alert.alert('Success', 'Profile updated successfully!');
    } catch {
      Alert.alert('Error', 'Failed to save profile details.');
    }
  };

  const handlePickAvatar = async () => {
    let permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) return Alert.alert('Permission required.');

    const result = await ImagePicker.launchImageLibraryAsync();
    if (!result.canceled) {
      setAvatar(result.assets[0].uri);
    }
  };

  const handleLogout = async () => {
    await SecureStore.deleteItemAsync('userToken');
    navigation.reset({ index: 0, routes: [{ name: 'Welcome' }] });
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#3b82f6', '#0ea5e9']} style={styles.header}>
        <TouchableOpacity onPress={handlePickAvatar}>
          <Image source={{ uri: avatar }} style={styles.avatar} />
          <View style={styles.iconBadge}>
            <Ionicons name="camera-outline" size={20} color="white" />
          </View>
        </TouchableOpacity>
        <TextInput
          style={styles.nameInput}
          value={name}
          onChangeText={setName}
          placeholder="Your Name"
          placeholderTextColor="#e0f2fe"
        />
        <TextInput
          style={styles.emailInput}
          value={email}
          onChangeText={setEmail}
          placeholder="Email Address"
          placeholderTextColor="#e0f2fe"
        />
      </LinearGradient>

      <View style={styles.section}>
        <Text style={styles.title}>About Me</Text>
        <TextInput
          value={about}
          onChangeText={setAbout}
          style={styles.aboutField}
          multiline
          placeholder="Tell something about yourself..."
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Preferred Language</Text>
        <View style={styles.languageSelector}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang}
              style={[
                styles.languageButton,
                lang === language && styles.languageSelected,
              ]}
              onPress={() => setLanguage(lang)}
            >
              <Text
                style={[
                  styles.languageText,
                  lang === language && styles.languageTextSelected,
                ]}
              >
                {lang}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
        <Ionicons name="save-outline" size={20} color="#fff" />
        <Text style={styles.saveText}>Save Changes</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
        <Ionicons name="log-out-outline" size={20} color="#fff" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },

  header: {
    paddingVertical: 40,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
    elevation: 6,
    marginBottom: 30,
  },
  avatar: {
    width: 115,
    height: 115,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#fff',
  },
  iconBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#0284c7',
    padding: 6,
    borderRadius: 12,
  },
  nameInput: {
    color: '#fff',
    fontSize: 22,
    marginTop: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
  emailInput: {
    color: '#e0f2fe',
    fontSize: 15,
    marginTop: 4,
    textAlign: 'center',
    opacity: 0.8,
  },

  section: {
    marginHorizontal: 18,
    marginBottom: 25,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
    color: '#1e293b',
  },
  aboutField: {
    backgroundColor: 'white',
    padding: 14,
    borderRadius: 16,
    fontSize: 15,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  languageSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  languageButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3b82f6',
    marginRight: 10,
    marginBottom: 10,
  },
  languageSelected: {
    backgroundColor: '#3b82f6',
  },
  languageText: { color: '#3b82f6', fontWeight: '600' },
  languageTextSelected: { color: 'white' },

  saveButton: {
    backgroundColor: '#10b981',
    marginHorizontal: 20,
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    marginTop: 10,
  },
  saveText: { color: 'white', marginLeft: 10, fontWeight: '700', fontSize: 16 },

  logoutButton: {
    backgroundColor: '#ef4444',
    marginHorizontal: 20,
    marginVertical: 25,
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutText: { color: 'white', marginLeft: 10, fontWeight: '700', fontSize: 16 },
});
