import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

interface WordItem {
  english: string;
  indonesian: string;
  type: string;
}

interface Props {
  history: WordItem[];
}

export default function HistoryScreen({ history }: Props) {
  return (
    <ScrollView style={styles.container}>
      {history.length === 0 ? (
        <View style={styles.center}>
          <Text>No search history yet.</Text>
        </View>
      ) : (
        history.map((item, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.kata}>{item.english}</Text>
            <Text style={styles.kelas}>{item.type}</Text>
            <Text style={styles.arti}>{item.indonesian}</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f4f8' },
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
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 50 },
});
