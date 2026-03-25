import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function ArtistsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <Text style={styles.title}>ARTISTS</Text>
      </View>

      {/* Top Rated */}
      <Text style={styles.sectionLabel}>🏆 Top Rated All Time</Text>
      {TOP_RATED.map((artist, i) => (
        <Pressable
          key={artist.id}
          style={styles.leaderRow}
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
            style={styles.leaderThumb}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
          <View style={styles.leaderBody}>
            <Text style={styles.leaderName}>{artist.name}</Text>
            <Text style={styles.leaderMeta}>
              {artist.genre} · {artist.seen} seen
            </Text>
          </View>
          <View style={styles.leaderRight}>
            <Text style={styles.leaderScore}>{artist.rating}</Text>
            <Text style={styles.leaderReviews}>{artist.reviews} reviews</Text>
          </View>
        </Pressable>
      ))}

      {/* Trending */}
      <Text style={styles.sectionLabel}>🔥 Trending This Week</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.carousel}
      >
        {TRENDING.map((artist) => (
          <Pressable
            key={artist.id}
            style={styles.trendCard}
            onPress={() => router.push(`/artist/${artist.slug}`)}
          >
            <LinearGradient
              colors={artist.colors}
              style={styles.trendImg}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.trendBadge}>
                <Text style={styles.trendBadgeText}>{artist.trend}</Text>
              </View>
            </LinearGradient>
            <Text style={styles.trendName}>{artist.name}</Text>
            <Text style={styles.trendSub}>
              {artist.rating} · {artist.genre}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* By Genre */}
      <Text style={styles.sectionLabel}>Browse by Genre</Text>
      <View style={styles.genreGrid}>
        {GENRES.map((genre) => (
          <Pressable key={genre.id} style={styles.genreTile}>
            <LinearGradient
              colors={genre.colors}
              style={styles.genreGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Text style={styles.genreEmoji}>{genre.emoji}</Text>
              <Text style={styles.genreName}>{genre.name}</Text>
              <Text style={styles.genreCount}>{genre.count} artists</Text>
            </LinearGradient>
          </Pressable>
        ))}
      </View>

      {/* Upcoming Events */}
      <Text style={styles.sectionLabel}>🎪 Upcoming Events</Text>
      {EVENTS.map((event) => (
        <Pressable
          key={event.id}
          style={styles.eventCard}
          onPress={() => router.push(`/festival/${event.slug}`)}
        >
          <LinearGradient
            colors={event.colors}
            style={styles.eventGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={styles.eventLeft}>
              <Text style={styles.eventEmoji}>{event.emoji}</Text>
              <View>
                <Text style={styles.eventName}>{event.name}</Text>
                <Text style={styles.eventMeta}>
                  {event.location} · {event.date}
                </Text>
                <View style={styles.eventTagRow}>
                  {event.tags.map((tag) => (
                    <View key={tag} style={styles.eventTag}>
                      <Text style={styles.eventTagText}>{tag}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
            <View style={styles.eventRight}>
              <Text style={styles.eventLineup}>{event.artists} artists</Text>
              <Text style={styles.eventLineupSub}>in lineup</Text>
            </View>
          </LinearGradient>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const TOP_RATED = [
  {
    id: "1",
    name: "Fred again..",
    slug: "fred-again",
    genre: "Electronic",
    seen: "42.8k",
    rating: "9.4",
    reviews: "847",
    colors: ["#0d0020", "#ff6ec7"] as const,
  },
  {
    id: "2",
    name: "ODESZA",
    slug: "odesza",
    genre: "Electronic",
    seen: "31.4k",
    rating: "9.4",
    reviews: "744",
    colors: ["#000d1a", "#5c9eff"] as const,
  },
  {
    id: "3",
    name: "Peggy Gou",
    slug: "peggy-gou",
    genre: "House",
    seen: "21.8k",
    rating: "9.3",
    reviews: "389",
    colors: ["#1a000d", "#ff3fa0"] as const,
  },
  {
    id: "4",
    name: "Dom Dolla",
    slug: "dom-dolla",
    genre: "House",
    seen: "38.2k",
    rating: "9.2",
    reviews: "612",
    colors: ["#001a0d", "#1DB954"] as const,
  },
  {
    id: "5",
    name: "John Summit",
    slug: "john-summit",
    genre: "Tech House",
    seen: "29.5k",
    rating: "9.1",
    reviews: "521",
    colors: ["#1a0500", "#ff5c35"] as const,
  },
  {
    id: "6",
    name: "Jungle",
    slug: "jungle",
    genre: "Funk",
    seen: "14.1k",
    rating: "9.1",
    reviews: "298",
    colors: ["#1a1a00", "#E8FF47"] as const,
  },
  {
    id: "7",
    name: "Four Tet",
    slug: "four-tet",
    genre: "Electronic",
    seen: "18.3k",
    rating: "9.0",
    reviews: "412",
    colors: ["#0d1a00", "#88ff44"] as const,
  },
  {
    id: "8",
    name: "Bonobo",
    slug: "bonobo",
    genre: "Electronic",
    seen: "16.2k",
    rating: "8.9",
    reviews: "334",
    colors: ["#1a0d00", "#ff8800"] as const,
  },
];

const TRENDING = [
  {
    id: "1",
    name: "Sara Landry",
    slug: "sara-landry",
    genre: "Techno",
    rating: "9.4",
    trend: "↑ 240%",
    colors: ["#000d1a", "#5c9eff"] as const,
  },
  {
    id: "2",
    name: "Skrillex",
    slug: "skrillex",
    genre: "Bass",
    rating: "9.2",
    trend: "↑ 180%",
    colors: ["#1a0010", "#ff0080"] as const,
  },
  {
    id: "3",
    name: "Bicep",
    slug: "bicep",
    genre: "Electronic",
    rating: "9.1",
    trend: "↑ 120%",
    colors: ["#00101a", "#0088ff"] as const,
  },
  {
    id: "4",
    name: "Labrinth",
    slug: "labrinth",
    genre: "R&B",
    rating: "9.3",
    trend: "↑ 95%",
    colors: ["#1a000d", "#ff3fa0"] as const,
  },
];

const GENRES = [
  {
    id: "1",
    name: "House",
    emoji: "🏠",
    count: "284",
    colors: ["#001a0d", "#1DB954"] as const,
  },
  {
    id: "2",
    name: "Techno",
    emoji: "⚙️",
    count: "198",
    colors: ["#000d1a", "#5c9eff"] as const,
  },
  {
    id: "3",
    name: "Electronic",
    emoji: "⚡",
    count: "412",
    colors: ["#0d0020", "#ff6ec7"] as const,
  },
  {
    id: "4",
    name: "Hip-Hop",
    emoji: "🎤",
    count: "321",
    colors: ["#1a0500", "#ff5c35"] as const,
  },
  {
    id: "5",
    name: "Indie",
    emoji: "🎸",
    count: "267",
    colors: ["#1a1a00", "#E8FF47"] as const,
  },
  {
    id: "6",
    name: "R&B",
    emoji: "🎵",
    count: "189",
    colors: ["#1a000d", "#ff3fa0"] as const,
  },
];

const EVENTS = [
  {
    id: "1",
    name: "Coachella 2025",
    slug: "coachella-2025",
    location: "Indio, CA",
    date: "Apr 11–20",
    emoji: "🎪",
    artists: 148,
    colors: ["#1a0500", "#3a1000"] as const,
    tags: ["Electronic", "Hip-Hop", "Indie"],
  },
  {
    id: "2",
    name: "Camp Flog Gnaw 2025",
    slug: "camp-flog-gnaw-2025",
    location: "Los Angeles, CA",
    date: "Nov 2025",
    emoji: "🏕️",
    artists: 42,
    colors: ["#000d1a", "#001a3a"] as const,
    tags: ["Hip-Hop", "R&B", "Alternative"],
  },
  {
    id: "3",
    name: "Stagecoach 2025",
    slug: "stagecoach-2025",
    location: "Indio, CA",
    date: "Apr 25–27",
    emoji: "🤠",
    artists: 64,
    colors: ["#1a1000", "#3a2800"] as const,
    tags: ["Country", "Americana"],
  },
  {
    id: "4",
    name: "EDC Las Vegas 2025",
    slug: "edc-2025",
    location: "Las Vegas, NV",
    date: "May 16–18",
    emoji: "⚡",
    artists: 200,
    colors: ["#000d1a", "#001530"] as const,
    tags: ["Electronic", "House", "Techno"],
  },
  {
    id: "5",
    name: "Outside Lands 2025",
    slug: "outside-lands-2025",
    location: "San Francisco, CA",
    date: "Aug 2025",
    emoji: "🌁",
    artists: 90,
    colors: ["#001a0d", "#003320"] as const,
    tags: ["Indie", "Electronic", "Hip-Hop"],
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
  title: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 46,
    color: "#f0ede8",
    letterSpacing: 2,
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
  leaderRow: {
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
  leaderThumb: {
    width: 46,
    height: 46,
    borderRadius: 10,
    flexShrink: 0,
  },
  leaderBody: {
    flex: 1,
    minWidth: 0,
  },
  leaderName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
  },
  leaderMeta: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  leaderRight: {
    alignItems: "flex-end",
    flexShrink: 0,
  },
  leaderScore: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 26,
    color: "#E8FF47",
    lineHeight: 28,
  },
  leaderReviews: {
    fontSize: 10,
    color: "#444",
    marginTop: 1,
  },
  carousel: {
    paddingHorizontal: 20,
    gap: 12,
  },
  trendCard: {
    width: 136,
  },
  trendImg: {
    width: 136,
    height: 136,
    borderRadius: 16,
    marginBottom: 9,
    justifyContent: "flex-start",
    alignItems: "flex-start",
    padding: 8,
  },
  trendBadge: {
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.2)",
  },
  trendBadgeText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#E8FF47",
    letterSpacing: 0.5,
  },
  trendName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
  },
  trendSub: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
  },
  genreGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 8,
  },
  genreTile: {
    width: "31%",
    borderRadius: 14,
    overflow: "hidden",
  },
  genreGradient: {
    padding: 14,
    aspectRatio: 1,
    justifyContent: "flex-end",
  },
  genreEmoji: {
    fontSize: 24,
    marginBottom: 6,
  },
  genreName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#fff",
  },
  genreCount: {
    fontSize: 11,
    color: "rgba(255,255,255,0.6)",
    marginTop: 2,
  },
  eventCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 16,
    overflow: "hidden",
  },
  eventGradient: {
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  eventLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  eventEmoji: {
    fontSize: 32,
  },
  eventName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#f0ede8",
  },
  eventMeta: {
    fontSize: 12,
    color: "rgba(255,255,255,0.5)",
    marginTop: 2,
  },
  eventTagRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 6,
    flexWrap: "wrap",
  },
  eventTag: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.15)",
  },
  eventTagText: {
    fontSize: 10,
    color: "rgba(255,255,255,0.6)",
    fontWeight: "500",
  },
  eventRight: {
    alignItems: "center",
    flexShrink: 0,
    marginLeft: 12,
  },
  eventLineup: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 28,
    color: "#E8FF47",
    lineHeight: 30,
  },
  eventLineupSub: {
    fontSize: 10,
    color: "rgba(255,255,255,0.4)",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
