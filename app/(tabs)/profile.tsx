import { useEffect } from "react";
import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useArtistStore } from "@/store/artistStore";

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { cache, fetchArtist } = useArtistStore();

  useEffect(() => {
    SEEN_ARTISTS.forEach((a) => fetchArtist(a.slug));
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View style={styles.profileTop}>
          <LinearGradient
            colors={["#E8FF47", "#ff5c35"]}
            style={styles.avatar}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.avatarText}>J</Text>
          </LinearGradient>
          <Pressable style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </Pressable>
        </View>
        <Text style={styles.name}>JUSTIN</Text>
        <Text style={styles.handle}>@justinb · Bend, OR</Text>
        <View style={styles.followRow}>
          <Text style={styles.followStat}>
            <Text style={styles.followNum}>214</Text> followers
          </Text>
          <Text style={styles.followStat}>
            <Text style={styles.followNum}>187</Text> following
          </Text>
        </View>
      </View>

      {/* Stats grid */}
      <View style={styles.statsGrid}>
        <View style={styles.statTile}>
          <Text style={styles.statLabel}>Artists Seen</Text>
          <Text style={styles.statVal}>87</Text>
          <Text style={styles.statSub}>across 12 festivals</Text>
        </View>
        <View style={styles.statTile}>
          <Text style={styles.statLabel}>Total Sets</Text>
          <Text style={styles.statVal}>124</Text>
          <Text style={styles.statSub}>since 2018</Text>
        </View>
        <View style={styles.statTile}>
          <Text style={styles.statLabel}>Avg Rating</Text>
          <Text style={[styles.statVal, styles.accent]}>8.7</Text>
          <Text style={styles.statSub}>you're selective</Text>
        </View>
        <View style={styles.statTile}>
          <Text style={styles.statLabel}>Countries</Text>
          <Text style={styles.statVal}>4</Text>
          <Text style={styles.statSub}>US · UK · NL · MX</Text>
        </View>
        <View style={[styles.statTile, styles.statTileWide]}>
          <Text style={styles.statLabel}>Most Seen Artist</Text>
          <View style={styles.mostSeenRow}>
            <Text style={[styles.statVal, styles.orange]}>Dom Dolla</Text>
            <Text style={styles.mostSeenCount}>5×</Text>
          </View>
          <Text style={styles.statSub}>Top Genre: House · Techno</Text>
        </View>
      </View>

      {/* Top sets */}
      <Text style={styles.sectionLabel}>Your Top Sets</Text>
      {TOP_SETS.map((set, i) => (
        <Pressable
          key={set.id}
          style={styles.setItem}
          onPress={() => router.push(`/artist/${set.slug}`)}
        >
          <Text style={[styles.setNum, i === 0 && styles.setNumGold]}>
            {i + 1}
          </Text>
          <View style={styles.setBody}>
            <Text style={styles.setArtist}>{set.artist}</Text>
            <Text style={styles.setEvent}>{set.event}</Text>
          </View>
          <Text style={styles.setScore}>{set.score}</Text>
        </Pressable>
      ))}

      <Text style={styles.sectionLabel}>Artists Seen</Text>
      <View style={styles.artistGrid}>
        {SEEN_ARTISTS.map((artist) => {
          const imageUrl = cache[artist.slug]?.spotify?.images?.[0]?.url ?? null;
          return (
            <Pressable
              key={artist.id}
              style={styles.artistPoster}
              onPress={() => router.push(`/artist/${artist.slug}`)}
            >
              {imageUrl ? (
                <Image
                  source={{ uri: imageUrl }}
                  style={styles.artistPosterImage}
                  contentFit="cover"
                />
              ) : (
                <LinearGradient
                  colors={artist.colors}
                  style={styles.artistPosterGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />
              )}
              <View style={styles.artistPosterOverlay}>
                <Text style={styles.artistPosterName}>{artist.name}</Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const TOP_SETS = [
  {
    id: "1",
    artist: "Fred again..",
    event: "Coachella 2024 · Sahara Stage",
    slug: "fred-again",
    score: "9.7",
  },
  {
    id: "2",
    artist: "ODESZA",
    event: "Lightning in a Bottle 2023",
    slug: "odesza",
    score: "9.6",
  },
  {
    id: "3",
    artist: "Rufus du Sol",
    event: "CRSSD Festival 2022",
    slug: "rufus",
    score: "9.4",
  },
  {
    id: "4",
    artist: "Dom Dolla",
    event: "EDC Las Vegas 2024",
    slug: "dom-dolla",
    score: "9.3",
  },
  {
    id: "5",
    artist: "Jungle",
    event: "Outside Lands 2023",
    slug: "jungle",
    score: "9.1",
  },
];

const SEEN_ARTISTS = [
  {
    id: "1",
    name: "Fred again..",
    slug: "fred-again",
    colors: ["#0d0020", "#ff6ec7"] as const,
  },
  {
    id: "2",
    name: "Dom Dolla",
    slug: "dom-dolla",
    colors: ["#001a0d", "#1DB954"] as const,
  },
  {
    id: "3",
    name: "ODESZA",
    slug: "odesza",
    colors: ["#000d1a", "#5c9eff"] as const,
  },
  {
    id: "4",
    name: "Peggy Gou",
    slug: "peggy-gou",
    colors: ["#1a000d", "#ff3fa0"] as const,
  },
  {
    id: "5",
    name: "John Summit",
    slug: "john-summit",
    colors: ["#1a0500", "#ff5c35"] as const,
  },
  {
    id: "6",
    name: "Jungle",
    slug: "jungle",
    colors: ["#1a1a00", "#E8FF47"] as const,
  },
  {
    id: "7",
    name: "Rufus du Sol",
    slug: "rufus-du-sol",
    colors: ["#00001a", "#a56eff"] as const,
  },
  {
    id: "8",
    name: "Sara Landry",
    slug: "sara-landry",
    colors: ["#000d1a", "#00cfff"] as const,
  },
  {
    id: "9",
    name: "Skrillex",
    slug: "skrillex",
    colors: ["#1a0010", "#ff0080"] as const,
  },
  {
    id: "10",
    name: "Four Tet",
    slug: "four-tet",
    colors: ["#0d1a00", "#88ff44"] as const,
  },
  {
    id: "11",
    name: "Bicep",
    slug: "bicep",
    colors: ["#00101a", "#0088ff"] as const,
  },
  {
    id: "12",
    name: "Bonobo",
    slug: "bonobo",
    colors: ["#1a0d00", "#ff8800"] as const,
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080808",
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  profileTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 14,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#080808",
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
  },
  editBtn: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    backgroundColor: "#181818",
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  editBtnText: {
    fontSize: 13,
    color: "#f0ede8",
    fontWeight: "500",
  },
  name: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 42,
    color: "#f0ede8",
    letterSpacing: 1,
  },
  handle: {
    fontSize: 14,
    color: "#666",
    marginTop: 2,
  },
  followRow: {
    flexDirection: "row",
    gap: 20,
    marginTop: 12,
    marginBottom: 4,
  },
  followStat: {
    fontSize: 13,
    color: "#666",
  },
  followNum: {
    color: "#f0ede8",
    fontWeight: "600",
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    padding: 20,
    paddingBottom: 0,
  },
  statTile: {
    width: "47.5%",
    backgroundColor: "#111",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.08)",
    borderRadius: 16,
    padding: 15,
  },
  statTileWide: {
    width: "100%",
  },
  statLabel: {
    fontSize: 10,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 1.5,
    fontWeight: "600",
    marginBottom: 7,
  },
  statVal: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 40,
    color: "#E8FF47",
    letterSpacing: 1,
    lineHeight: 42,
  },
  accent: {
    color: "#E8FF47",
  },
  orange: {
    color: "#ff5c35",
    fontSize: 32,
  },
  statSub: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  mostSeenRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 10,
  },
  mostSeenCount: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 28,
    color: "#444",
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
  setItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  setNum: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 22,
    color: "#444",
    minWidth: 28,
  },
  setNumGold: {
    color: "#FFD700",
  },
  setBody: {
    flex: 1,
    minWidth: 0,
  },
  setArtist: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
  },
  setEvent: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  setScore: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 26,
    color: "#E8FF47",
  },
  artistGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 6,
  },
  artistPoster: {
    width: "31%",
    aspectRatio: 2 / 3,
    borderRadius: 8,
    overflow: "hidden",
  },
  artistPosterImage: {
    flex: 1,
  },
  artistPosterGradient: {
    flex: 1,
  },
  artistPosterOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 8,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  artistPosterName: {
    fontSize: 11,
    fontWeight: "600",
    color: "rgba(255,255,255,0.9)",
    lineHeight: 14,
  },
});
