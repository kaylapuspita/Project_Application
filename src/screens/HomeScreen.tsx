import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import dictionary from '../api/englishDictionary.json';
import { Audio } from 'expo-av';


interface WordItem {
  english: string;
  indonesian: string;
  type: string;
}

const popularWords = ["water", "apple", "run", "beautiful", "house"];

export default function HomeScreen() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<WordItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<WordItem[]>([]);

  const handleSearch = async (word?: string) => {
    const searchTerm = word || query;
    if (!searchTerm.trim()) return;

    setLoading(true);
    try {
      const res = await fetch(
        'https://6916b095a7a34288a27e0ba9.mockapi.io/WordlyApp/EnglishDictionary'
      );
      const data: WordItem[] = await res.json();

      const filtered = data.filter(item =>
        item.english?.toLowerCase().includes(searchTerm.toLowerCase())
      );

      setResults(filtered);
      setQuery(searchTerm);

      // Simpan ke riwayat
      const newHistory = filtered.length > 0
        ? [filtered[0], ...history.filter(h => h.english !== filtered[0].english)]
        : history;
      setHistory(newHistory);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // Fungsi highlight kata
  const renderHighlightedText = (text: string, highlight: string) => {
    if (!highlight) return <Text>{text}</Text>;
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    return (
      <Text>
        {parts.map((part, index) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <Text key={index} style={styles.highlight}>
              {part}
            </Text>
          ) : (
            <Text key={index}>{part}</Text>
          )
        )}
      </Text>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="language-outline" size={26} color="#3b82f6" />
        <Text style={styles.logoText}>Wordly</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color="#555" />
        <TextInput
          style={styles.input}
          placeholder="Search for an English word"
          value={query}
          onChangeText={setQuery}
        />
        <TouchableOpacity onPress={() => handleSearch()}>
          <Ionicons name="arrow-forward-circle" size={28} color="#3b82f6" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Popular Words</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {popularWords.map((word, index) => (
          <TouchableOpacity
            key={index}
            style={styles.popularCard}
            onPress={() => handleSearch(word)}
          >
            <Text style={styles.popularText}>{word}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {loading && <ActivityIndicator size="large" color="#3b82f6" style={{ marginTop: 20 }} />}
      
      {!loading && results.length > 0 && (
        <View style={{ marginTop: 20 }}>
          {results.map((item, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.kata}>
                {renderHighlightedText(item.english, query)}
              </Text>
              <Text style={styles.kelas}>{item.type}</Text>
              <Text style={styles.arti}>{item.indonesian}</Text>
            </View>
          ))}
        </View>
      )}

      {!loading && results.length === 0 && query.trim() !== '' && (
        <Text style={{ marginTop: 20, color: '#555' }}>
          No results found for "{query}"
        </Text>
      )}

      {history.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Search History</Text>
          {history.map((item, index) => (
            <View key={index} style={styles.card}>
              <Text style={styles.kata}>
                {renderHighlightedText(item.english, query)}
              </Text>
              <Text style={styles.kelas}>{item.type}</Text>
              <Text style={styles.arti}>{item.indonesian}</Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f4f8', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginTop: 40 },
  logoText: { fontSize: 22, fontWeight: '700', marginLeft: 8, color: '#3b82f6' },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 10,
    borderRadius: 12,
    marginTop: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
  input: { flex: 1, padding: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 10, color: '#1e293b' },
  popularCard: { backgroundColor: '#3b82f6', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10, marginRight: 12 },
  popularText: { color: '#fff', fontWeight: '600' },
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  kata: { fontWeight: 'bold', fontSize: 16 },
  kelas: { fontStyle: 'italic', color: '#555', marginBottom: 4 },
  arti: { color: '#333' },
  highlight: { backgroundColor: '#FFFF00' },
});
