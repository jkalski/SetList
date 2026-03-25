import { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

const CATEGORIES = ["All", "Artists", "Festivals", "Venues", "Users"];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.title}>DISCOVER</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Artists, festivals, venues..."
          placeholderTextColor="#444"
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
        />
      </View>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.pills}
      >
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat}
            style={[styles.pill, activeCategory === cat && styles.pillActive]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text
              style={[
                styles.pillText,
                activeCategory === cat && styles.pillTextActive,
              ]}
            >
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Top Artists */}
      <Text style={styles.sectionLabel}>Top Artists</Text>
      {ARTISTS.map((artist) => (
        <Pressable
          key={artist.id}
          style={styles.result}
          onPress={() => router.push(`/artist/${artist.slug}`)}
        >
          <LinearGradient
            colors={artist.colors}
            style={styles.resultThumb}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.resultBody}>
            <Text style={styles.resultName}>{artist.name}</Text>
            <Text style={styles.resultMeta}>{artist.meta}</Text>
          </View>
          <Text style={styles.resultRating}>{artist.rating}</Text>
        </Pressable>
      ))}

      {/* Festivals */}
      <Text style={styles.sectionLabel}>Festivals</Text>
      {FESTIVALS.map((fest) => (
        <Pressable
          key={fest.id}
          style={styles.result}
          onPress={() => router.push(`/artist/${fest.slug}`)}
        >
          <LinearGradient
            colors={fest.colors}
            style={[styles.resultThumb, styles.resultThumbFest]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.festEmoji}>{fest.emoji}</Text>
          </LinearGradient>
          <View style={styles.resultBody}>
            <Text style={styles.resultName}>{fest.name}</Text>
            <Text style={styles.resultMeta}>{fest.meta}</Text>
          </View>
          <View style={styles.festDate}>
            <Text style={styles.festDateText}>{fest.month}</Text>
            <Text style={styles.festDateYear}>{fest.year}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const ARTISTS = [
  {
    id: "1",
    name: "Fred again..",
    slug: "fred-again",
    meta: "Electronic · 42,819 seen · 847 reviews",
    rating: "9.6",
    colors: ["#0d0020", "#3a0070", "#ff6ec7"] as const,
  },
  {
    id: "2",
    name: "ODESZA",
    slug: "odesza",
    meta: "Electronic · 31,442 seen · 744 reviews",
    rating: "9.4",
    colors: ["#000d1a", "#001a3a", "#5c9eff"] as const,
  },
  {
    id: "3",
    name: "Peggy Gou",
    slug: "peggy-gou",
    meta: "House · 21,880 seen · 389 reviews",
    rating: "9.3",
    colors: ["#1a000d", "#3a0020", "#ff3fa0"] as const,
  },
  {
    id: "4",
    name: "Dom Dolla",
    slug: "dom-dolla",
    meta: "House · 38,201 seen · 612 reviews",
    rating: "9.2",
    colors: ["#001a0d", "#003a1a", "#1DB954"] as const,
  },
];

const FESTIVALS = [
  {
    id: "1",
    name: "Coachella",
    slug: "coachella",
    meta: "Indio, CA · 2,841 sets logged",
    emoji: "🎪",
    month: "APR",
    year: "2025",
    colors: ["#1a0500", "#5a1500", "#ff5c35"] as const,
  },
  {
    id: "2",
    name: "EDC Las Vegas",
    slug: "edc",
    meta: "Las Vegas, NV · 1,923 sets logged",
    emoji: "⚡",
    month: "MAY",
    year: "2025",
    colors: ["#000d1a", "#001a3a", "#5c9eff"] as const,
  },
  {
    id: "3",
    name: "Lightning in a Bottle",
    slug: "lib",
    meta: "Central CA · 887 sets logged",
    emoji: "🌲",
    month: "MAY",
    year: "2025",
    colors: ["#001a0d", "#003a1a", "#1DB954"] as const,
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080808",
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  title: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 46,
    color: "#f0ede8",
    letterSpacing: 2,
  },
  searchBar: {
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: "#181818",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 10,
  },
  searchIcon: {
    fontSize: 18,
    color: "#666",
  },
  searchInput: {
    flex: 1,
    paddingVertical: 13,
    fontSize: 15,
    color: "#f0ede8",
    fontFamily: "Geist_400Regular",
  },
  pills: {
    paddingHorizontal: 20,
    gap: 8,
    marginBottom: 4,
  },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  pillActive: {
    backgroundColor: "#E8FF47",
    borderColor: "#E8FF47",
  },
  pillText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#f0ede8",
    fontFamily: "Geist_500Medium",
  },
  pillTextActive: {
    color: "#000",
    fontWeight: "700",
  },
  sectionLabel: {
    fontSize: 10,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: "#666",
    fontWeight: "600",
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 12,
  },
  result: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  resultThumb: {
    width: 52,
    height: 52,
    borderRadius: 12,
    flexShrink: 0,
  },
  resultThumbFest: {
    alignItems: "center",
    justifyContent: "center",
  },
  festEmoji: {
    fontSize: 22,
  },
  resultBody: {
    flex: 1,
    minWidth: 0,
  },
  resultName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#f0ede8",
  },
  resultMeta: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  resultRating: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 24,
    color: "#E8FF47",
    flexShrink: 0,
  },
  festDate: {
    alignItems: "center",
    flexShrink: 0,
  },
  festDateText: {
    fontSize: 11,
    color: "#666",
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  festDateYear: {
    fontSize: 11,
    color: "#444",
    marginTop: 1,
  },
});
