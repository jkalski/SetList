import { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { ArtistThumbnail } from "@/components/ui/ArtistThumbnail";
import { useArtistStore } from "@/store/artistStore";
import { formatSetlistEvent, formatVenueLocation } from "@/lib/setlistfm";

function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

const HERO_SLUG = "fred-again";

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { cache, fetchArtist } = useArtistStore();

  useEffect(() => {
    fetchArtist(HERO_SLUG);
  }, []);

  const hero = cache[HERO_SLUG];
  const heroName = hero?.spotify?.name ?? "Fred again..";
  const heroImageUrl = hero?.albumCovers?.[0] ?? hero?.spotify?.images?.[0]?.url ?? null;
  const heroPopularity = hero?.spotify?.popularity ?? null;
  const heroLastSet = hero?.setlists?.[0] ?? null;
  const heroFollowers = hero?.spotify?.followers?.total ?? null;
  let heroMeta = "";
  if (heroLastSet) {
    heroMeta = formatVenueLocation(heroLastSet);
  } else if (heroFollowers !== null) {
    heroMeta = `${formatFollowers(heroFollowers)} followers`;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
        <View>
          <Text style={styles.wordmark}>SETLIST</Text>
          <Text style={styles.tagline}>Track every set.</Text>
        </View>
        <Pressable onPress={() => router.push("/(tabs)/profile")}>
          <LinearGradient
            colors={["#E8FF47", "#ff5c35"]}
            style={styles.avatar}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.avatarText}>J</Text>
          </LinearGradient>
        </Pressable>
      </View>

      {/* Section label */}
      <Text style={styles.sectionLabel}>🔥 Trending now</Text>

      {/* Hero card */}
      <Pressable
        onPress={() => router.push(`/artist/${HERO_SLUG}`)}
        style={styles.heroCard}
      >
        {/* Background image or gradient */}
        {heroImageUrl ? (
          <Image
            source={{ uri: heroImageUrl }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />
        ) : (
          <LinearGradient
            colors={["#0d0020", "#3a0070", "#ff6ec7"]}
            style={StyleSheet.absoluteFillObject}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        )}
        {/* Scrim */}
        <LinearGradient
          colors={["rgba(0,0,0,0.15)", "rgba(0,0,0,0.75)"]}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
        />

        {/* Popularity badge */}
        {heroPopularity !== null && (
          <View style={styles.ratingBadge}>
            <Text style={styles.ratingBig}>{heroPopularity}</Text>
            <Text style={styles.ratingSub}>popularity</Text>
          </View>
        )}

        {/* Content */}
        <View style={styles.heroContent}>
          {heroLastSet && (
            <View style={styles.heroTag}>
              <Text style={styles.heroTagText}>
                🎤 {formatSetlistEvent(heroLastSet)}
              </Text>
            </View>
          )}
          <Text style={styles.heroName}>{heroName.toUpperCase()}</Text>
          <Text style={styles.heroMeta}>{heroMeta}</Text>
        </View>
      </Pressable>

      {/* Section label */}
      <Text style={styles.sectionLabel}>Rising this week</Text>

      {/* Trending carousel */}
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
            <View style={styles.trendImg}>
              <ArtistThumbnail slug={artist.slug} colors={artist.colors} />
              {artist.badge && (
                <View style={styles.trendBadge}>
                  <Text style={styles.trendBadgeText}>{artist.badge}</Text>
                </View>
              )}
            </View>
            <Text style={styles.trendName}>{artist.name}</Text>
            <Text style={styles.trendSub}>{artist.meta}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Section label */}
      <Text style={styles.sectionLabel}>Friends' recent sets</Text>

      {/* Feed */}
      {FEED.map((item) => (
        <Pressable
          key={item.id}
          style={styles.feedItem}
          onPress={() => router.push(`/artist/${item.slug}`)}
        >
          <LinearGradient
            colors={item.colors}
            style={styles.feedAvatar}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.feedAvatarText}>{item.initial}</Text>
          </LinearGradient>
          <View style={styles.feedBody}>
            <Text style={styles.feedUser}>{item.user}</Text>
            <Text style={styles.feedText}>
              saw <Text style={styles.feedBold}>{item.artist}</Text> at{" "}
              {item.festival}
            </Text>
            <Text style={styles.feedTime}>
              {item.time} · "{item.quote}"
            </Text>
          </View>
          <Text style={styles.feedRating}>{item.rating}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const TRENDING = [
  {
    id: "1",
    name: "Sara Landry",
    slug: "sara-landry",
    meta: "9.4 avg · 12.4k seen",
    badge: "🔥 Viral",
    colors: ["#000d1a", "#001a3a", "#5c9eff"] as const,
  },
  {
    id: "2",
    name: "Dom Dolla",
    slug: "dom-dolla",
    meta: "9.2 avg · 38.2k seen",
    badge: null,
    colors: ["#001a0d", "#003a1a", "#1DB954"] as const,
  },
  {
    id: "3",
    name: "John Summit",
    slug: "john-summit",
    meta: "9.1 avg · 29.5k seen",
    badge: "⚡ EDC",
    colors: ["#1a0500", "#5a1500", "#ff5c35"] as const,
  },
  {
    id: "4",
    name: "Peggy Gou",
    slug: "peggy-gou",
    meta: "9.3 avg · 21.8k seen",
    badge: null,
    colors: ["#1a000d", "#3a0020", "#ff3fa0"] as const,
  },
];

const FEED = [
  {
    id: "1",
    user: "Sarah K.",
    initial: "S",
    artist: "ODESZA",
    festival: "EDC Las Vegas",
    slug: "odesza",
    rating: "9.3",
    time: "2h ago",
    quote: "Peak moment of the summer",
    colors: ["#ff5c35", "#ffa500"] as const,
  },
  {
    id: "2",
    user: "Mike R.",
    initial: "M",
    artist: "Fred again..",
    festival: "Lollapalooza",
    slug: "fred-again",
    rating: "9.6",
    time: "5h ago",
    quote: "Cried three times, no regrets",
    colors: ["#5c9eff", "#a56eff"] as const,
  },
  {
    id: "3",
    user: "Alex M.",
    initial: "A",
    artist: "Dom Dolla",
    festival: "CRSSD Festival",
    slug: "dom-dolla",
    rating: "9.5",
    time: "1d ago",
    quote: "Best sunrise set I've experienced",
    colors: ["#E8FF47", "#1DB954"] as const,
  },
  {
    id: "4",
    user: "Tyler W.",
    initial: "T",
    artist: "Jungle",
    festival: "Outside Lands",
    slug: "jungle",
    rating: "8.9",
    time: "2d ago",
    quote: "Absolutely electric energy",
    colors: ["#ff3fa0", "#a56eff"] as const,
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  wordmark: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 38,
    color: "#E8FF47",
    letterSpacing: 3,
    lineHeight: 40,
  },
  tagline: {
    fontSize: 11,
    color: "#666",
    letterSpacing: 0.5,
    marginTop: 2,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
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
  heroCard: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: "hidden",
    height: 200,
  },
  heroGradient: {
    flex: 1,
    padding: 18,
  },
  ratingBadge: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 12,
    padding: 8,
    paddingHorizontal: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  ratingBig: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 28,
    color: "#E8FF47",
    lineHeight: 30,
  },
  ratingSub: {
    fontSize: 9,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 2,
  },
  heroContent: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 18,
  },
  heroTag: {
    backgroundColor: "#E8FF47",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
    marginBottom: 14,
  },
  heroTagText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#000",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  heroName: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 42,
    color: "#fff",
    letterSpacing: 1,
    lineHeight: 46,
  },
  heroMeta: {
    fontSize: 12,
    color: "rgba(255,255,255,0.55)",
    marginTop: 5,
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
    overflow: "hidden",
  },
  trendBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "#ff5c35",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 100,
  },
  trendBadgeText: {
    fontSize: 9,
    fontWeight: "700",
    color: "#fff",
    textTransform: "uppercase",
    letterSpacing: 1,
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
  feedItem: {
    flexDirection: "row",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(255,255,255,0.08)",
    alignItems: "center",
  },
  feedAvatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  feedAvatarText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
  },
  feedBody: {
    flex: 1,
    minWidth: 0,
  },
  feedUser: {
    fontSize: 13,
    fontWeight: "600",
    color: "#f0ede8",
  },
  feedText: {
    fontSize: 13,
    color: "#666",
    marginTop: 2,
    lineHeight: 18,
  },
  feedBold: {
    color: "#f0ede8",
    fontWeight: "600",
  },
  feedTime: {
    fontSize: 11,
    color: "#444",
    marginTop: 4,
  },
  feedRating: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 26,
    color: "#E8FF47",
    flexShrink: 0,
  },
});
