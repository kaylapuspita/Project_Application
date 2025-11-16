import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";

interface WordItem {
  english: string;
  indonesian: string;
  type: string;
  audio?: string;
}

export default function HistoryScreen() {
  const [data, setData] = useState<WordItem[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [playingAudio, setPlayingAudio] = useState<string | null>(null);

  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    fetch("https://6916b095a7a34288a27e0ba9.mockapi.io/WordlyApp/EnglishDictionary")
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.log("Fetch Error:", err))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  }, [search]);

  const filteredData = [...data]
    .filter((item) => item.english?.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const A = favorites.includes(a.english);
      const B = favorites.includes(b.english);
      return A === B ? 0 : A ? -1 : 1;
    });

  const toggleFav = (word: string) => {
    setFavorites((prev) =>
      prev.includes(word) ? prev.filter((w) => w !== word) : [...prev, word]
    );
  };

  const playSound = async (item: WordItem) => {
    if (!item.audio) return;
    setPlayingAudio(item.english);
    const { sound } = await Audio.Sound.createAsync({ uri: item.audio });
    await sound.playAsync();
    sound.setOnPlaybackStatusUpdate((status) => {
      // Guard against AVPlaybackStatusError which doesn't have isPlaying
      if ("isPlaying" in status) {
        if (!status.isPlaying) {
          setPlayingAudio(null);
          // Unload the sound to free resources (ignore errors)
          sound.unloadAsync().catch(() => {});
        }
      } else {
        // If an error status is received, clear playing state
        setPlayingAudio(null);
      }
    });
  };

  const highlight = (text: string, key: string) => {
    if (!key) return <Text>{text}</Text>;
    const parts = text.split(new RegExp(`(${key})`, "gi"));
    return (
      <Text>
        {parts.map((part, i) =>
          part.toLowerCase() === key.toLowerCase() ? (
            <Text key={i} style={styles.highlight}>
              {part}
            </Text>
          ) : (
            <Text key={i} style={styles.text}>
              {part}
            </Text>
          )
        )}
      </Text>
    );
  };

  if (loading)
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2B7CD3" />
        <Text style={{ marginTop: 10 }}>Loading Dictionary...</Text>
      </View>
    );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        <Ionicons name="book-outline" size={26} color="#1D4ED8" /> Word History
      </Text>

      <TextInput
        style={styles.input}
        placeholder="🔍 Search for a word..."
        value={search}
        onChangeText={setSearch}
      />

      <ScrollView ref={scrollRef} showsVerticalScrollIndicator={false}>
        {filteredData.map((item, i) => {
          const isFav = favorites.includes(item.english);
          return (
            <TouchableWithoutFeedback key={i}>
              <View style={[styles.card, isFav && styles.favorite]}>
                <View style={styles.row}>
                  <Text style={styles.word}>
                    {highlight(item.english, search)}
                  </Text>

                  <TouchableOpacity onPress={() => toggleFav(item.english)}>
                    <Ionicons
                      name={isFav ? "bookmark" : "bookmark-outline"}
                      size={26}
                      color={isFav ? "#F59E0B" : "#9CA3AF"}
                    />
                  </TouchableOpacity>
                </View>

                <Text style={styles.type}>{item.type}</Text>
                <Text style={styles.meaning}>{item.indonesian}</Text>

                <TouchableOpacity
                  style={styles.soundBtn}
                  onPress={() => playSound(item)}
                >
                  <Ionicons name="volume-high" size={20} color="#2B7CD3" />
                  <Text style={styles.soundText}>
                    {playingAudio === item.english ? "Playing..." : "Play Audio"}
                  </Text>
                </TouchableOpacity>
              </View>
            </TouchableWithoutFeedback>
          );
        })}

        {filteredData.length === 0 && (
          <Text style={styles.noResult}>No words match your search 🔍</Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#F1F5F9" },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1D4ED8",
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    backgroundColor: "#fff",
    borderColor: "#D1D5DB",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: "#E5E7EB",
  },
  favorite: {
    borderLeftColor: "#F59E0B",
  },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  word: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111827",
  },
  type: {
    fontStyle: "italic",
    color: "#6B7280",
    marginBottom: 6,
    fontSize: 14,
  },
  meaning: {
    fontSize: 16,
    color: "#374151",
    marginBottom: 12,
    lineHeight: 22,
  },
  soundBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    padding: 8,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  soundText: { marginLeft: 6, color: "#2B7CD3", fontWeight: "600" },
  highlight: { backgroundColor: "#FFFBCC" },
  text: { color: "#374151" },
  noResult: { textAlign: "center", marginTop: 20, color: "#9CA3AF", fontSize: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
