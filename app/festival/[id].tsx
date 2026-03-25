import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function FestivalScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View style={styles.hero}>
        <LinearGradient
          colors={["#1a0500", "#3a1000", "#ff5c35"]}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <LinearGradient
          colors={["transparent", "rgba(8,8,8,0.95)", "#080808"]}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0.3 }}
          end={{ x: 0, y: 1 }}
        />
        <Pressable
          style={[styles.backBtn, { top: insets.top + 12 }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <View style={styles.heroContent}>
          <Text style={styles.heroEmoji}>🎪</Text>
          <Text style={styles.festName}>COACHELLA{"\n"}2025</Text>
          <Text style={styles.festMeta}>Indio, CA · Apr 11–20, 2025</Text>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={[styles.statVal, styles.accent]}>9.2</Text>
          <Text style={styles.statLabel}>Avg Rating</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statVal}>148</Text>
          <Text style={styles.statLabel}>Artists</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statVal}>2.8k</Text>
          <Text style={styles.statLabel}>Sets Logged</Text>
        </View>
      </View>

      {/* Want to go button */}
      <View style={styles.actionRow}>
        <Pressable style={styles.btnPrimary}>
          <Text style={styles.btnPrimaryText}>★ Want to Go</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary}>
          <Text style={styles.btnSecondaryText}>✓ I went</Text>
        </Pressable>
      </View>

      {/* Lineup — Highest Rated */}
      <Text style={styles.sectionLabel}>Highest Rated Performers</Text>
      {LINEUP_TOP.map((artist, i) => (
        <Pressable
          key={artist.id}
          style={styles.lineupRow}
          onPress={() => router.push(`/artist/${artist.slug}`)}
        >
          <Text
            style={[
              styles.rank,
              i === 0 && styles.rankGold,
              i === 1 && styles.rankSilver,
              i === 2 && styles.rankBronze,
            ]}
          >
            {i + 1}
          </Text>
          <LinearGradient
            colors={artist.colors}
            style={styles.lineupThumb}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.lineupBody}>
            <Text style={styles.lineupName}>{artist.name}</Text>
            <Text style={styles.lineupMeta}>
              {artist.stage} · {artist.genre}
            </Text>
          </View>
          <View style={styles.lineupRight}>
            <Text style={styles.lineupScore}>{artist.rating}</Text>
            <Text style={styles.lineupSeen}>{artist.seen} seen</Text>
          </View>
        </Pressable>
      ))}

      {/* Full Lineup */}
      <Text style={styles.sectionLabel}>Full Lineup</Text>
      <View style={styles.fullLineupGrid}>
        {FULL_LINEUP.map((artist) => (
          <Pressable
            key={artist.id}
            style={styles.lineupPill}
            onPress={() => router.push(`/artist/${artist.slug}`)}
          >
            <Text style={styles.lineupPillName}>{artist.name}</Text>
            <Text style={styles.lineupPillRating}>{artist.rating}</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const LINEUP_TOP = [
  {
    id: "1",
    name: "Fred again..",
    slug: "fred-again",
    stage: "Sahara",
    genre: "Electronic",
    rating: "9.8",
    seen: "12.4k",
    colors: ["#0d0020", "#ff6ec7"] as const,
  },
  {
    id: "2",
    name: "Dom Dolla",
    slug: "dom-dolla",
    stage: "Sahara",
    genre: "House",
    rating: "9.5",
    seen: "9.2k",
    colors: ["#001a0d", "#1DB954"] as const,
  },
  {
    id: "3",
    name: "Skrillex",
    slug: "skrillex",
    stage: "Sahara",
    genre: "Bass",
    rating: "9.4",
    seen: "18.1k",
    colors: ["#1a0010", "#ff0080"] as const,
  },
  {
    id: "4",
    name: "Labrinth",
    slug: "labrinth",
    stage: "Gobi",
    genre: "R&B",
    rating: "9.3",
    seen: "7.8k",
    colors: ["#1a000d", "#ff3fa0"] as const,
  },
  {
    id: "5",
    name: "Four Tet",
    slug: "four-tet",
    stage: "Mojave",
    genre: "Electronic",
    rating: "9.2",
    seen: "6.1k",
    colors: ["#0d1a00", "#88ff44"] as const,
  },
];

const FULL_LINEUP = [
  { id: "1", name: "Fred again..", slug: "fred-again", rating: "9.8" },
  { id: "2", name: "Dom Dolla", slug: "dom-dolla", rating: "9.5" },
  { id: "3", name: "Skrillex", slug: "skrillex", rating: "9.4" },
  { id: "4", name: "Labrinth", slug: "labrinth", rating: "9.3" },
  { id: "5", name: "Four Tet", slug: "four-tet", rating: "9.2" },
  { id: "6", name: "Peggy Gou", slug: "peggy-gou", rating: "9.3" },
  { id: "7", name: "John Summit", slug: "john-summit", rating: "9.1" },
  { id: "8", name: "Jungle", slug: "jungle", rating: "9.1" },
  { id: "9", name: "Bicep", slug: "bicep", rating: "9.0" },
  { id: "10", name: "Bonobo", slug: "bonobo", rating: "8.9" },
  { id: "11", name: "Sara Landry", slug: "sara-landry", rating: "9.4" },
  { id: "12", name: "Rufus du Sol", slug: "rufus-du-sol", rating: "9.2" },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080808",
  },
  hero: {
    height: 280,
    position: "relative",
  },
  backBtn: {
    position: "absolute",
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    zIndex: 10,
  },
  backIcon: {
    fontSize: 18,
    color: "#fff",
  },
  heroContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  heroEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  festName: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 52,
    color: "#fff",
    letterSpacing: 1,
    lineHeight: 48,
  },
  festMeta: {
    fontSize: 13,
    color: "rgba(255,255,255,0.55)",
    marginTop: 6,
  },
  statsRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    backgroundColor: "#111",
    borderRadius: 16,
    overflow: "hidden",
  },
  stat: {
    flex: 1,
    paddingVertical: 15,
    alignItems: "center",
  },
  statDivider: {
    width: 0.5,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  statVal: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 28,
    color: "#f0ede8",
    letterSpacing: 1,
    lineHeight: 30,
  },
  accent: { color: "#E8FF47" },
  statLabel: {
    fontSize: 10,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 1.2,
    marginTop: 4,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  btnPrimary: {
    flex: 2,
    backgroundColor: "#E8FF47",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
  },
  btnPrimaryText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    letterSpacing: 0.4,
  },
  btnSecondary: {
    flex: 1,
    backgroundColor: "#181818",
    borderRadius: 12,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  btnSecondaryText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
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
  lineupRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  rank: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 22,
    color: "#444",
    minWidth: 24,
    textAlign: "center",
  },
  rankGold: { color: "#FFD700" },
  rankSilver: { color: "#C0C0C0" },
  rankBronze: { color: "#CD7F32" },
  lineupThumb: {
    width: 46,
    height: 46,
    borderRadius: 10,
    flexShrink: 0,
  },
  lineupBody: {
    flex: 1,
    minWidth: 0,
  },
  lineupName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
  },
  lineupMeta: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  lineupRight: {
    alignItems: "flex-end",
    flexShrink: 0,
  },
  lineupScore: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 26,
    color: "#E8FF47",
    lineHeight: 28,
  },
  lineupSeen: {
    fontSize: 10,
    color: "#444",
    marginTop: 1,
  },
  fullLineupGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 8,
    paddingBottom: 8,
  },
  lineupPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#111",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 100,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  lineupPillName: {
    fontSize: 13,
    fontWeight: "500",
    color: "#f0ede8",
  },
  lineupPillRating: {
    fontSize: 12,
    color: "#E8FF47",
    fontWeight: "600",
  },
});
