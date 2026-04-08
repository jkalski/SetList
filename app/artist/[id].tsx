import { useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import { useArtistStore } from "@/store/artistStore";
import {
  formatSetlistDate,
  formatVenueLocation,
  formatSetlistEvent,
  countSongs,
} from "@/lib/setlistfm";
import { Setlist } from "@/types";

// Fallback gradient colors per slug — used in hero overlay and thumbnails
const ARTIST_COLORS: Record<string, readonly [string, string, string]> = {
  "fred-again": ["#0d0020", "#3a0070", "#ff6ec7"],
  "dom-dolla": ["#001a0d", "#003a1a", "#1DB954"],
  odesza: ["#000d1a", "#001a3a", "#5c9eff"],
  "peggy-gou": ["#1a000d", "#3a0020", "#ff3fa0"],
  "john-summit": ["#1a0500", "#5a1500", "#ff5c35"],
  skrillex: ["#1a0010", "#3a0020", "#ff0080"],
  "sara-landry": ["#000d1a", "#001a3a", "#00cfff"],
  bicep: ["#00101a", "#001a3a", "#0088ff"],
  labrinth: ["#1a000d", "#3a0020", "#ff3fa0"],
  "four-tet": ["#0d1a00", "#1a3a00", "#88ff44"],
  bonobo: ["#1a0d00", "#3a1a00", "#ff8800"],
  jungle: ["#1a1a00", "#3a3a00", "#E8FF47"],
} as const;

const DEFAULT_COLORS = ["#111", "#222", "#333"] as const;

function getColors(slug: string): readonly [string, string, string] {
  return ARTIST_COLORS[slug] ?? DEFAULT_COLORS;
}

export default function ArtistDetailScreen() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { cache, fetchArtist } = useArtistStore();

  useEffect(() => {
    if (id) fetchArtist(id);
  }, [id]);

  const artist = cache[id ?? ""];
  const colors = getColors(id ?? "");

  // Loading state
  if (!artist || artist.loading) {
    return (
      <View style={styles.loadingContainer}>
        <LinearGradient
          colors={[colors[0], colors[1]]}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        />
        <ActivityIndicator size="large" color="#E8FF47" />
      </View>
    );
  }

  // Error state
  if (artist.error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Failed to load artist</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.errorBack}>← Go back</Text>
        </Pressable>
      </View>
    );
  }

  const { spotify, setlistArtist, setlists, totalSetlists, albumCovers } = artist;

  const name = spotify?.name ?? setlistArtist?.name ?? id ?? "";
  const genres = spotify?.genres?.slice(0, 3) ?? [];
  const imageUrl = spotify?.images?.[0]?.url ?? null;
  const followers = spotify?.followers?.total ?? 0;
  const popularity = spotify?.popularity ?? 0;

  // Most recent setlist = last performance
  const lastSetlist = setlists[0] ?? null;

  // Recent setlists for the list (skip first since it's "last performance")
  const recentSets = setlists.slice(0, 8);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero */}
      <View style={styles.hero}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={StyleSheet.absoluteFillObject}
            contentFit="cover"
          />
        ) : (
          <LinearGradient
            colors={colors}
            style={StyleSheet.absoluteFillObject}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />
        )}
        {/* Scrim so text stays readable over photo */}
        <LinearGradient
          colors={["rgba(0,0,0,0.2)", "rgba(8,8,8,0.85)", "#080808"]}
          style={StyleSheet.absoluteFillObject}
          start={{ x: 0, y: 0.1 }}
          end={{ x: 0, y: 1 }}
        />
        <Pressable
          style={[styles.backBtn, { top: insets.top + 12 }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backIcon}>←</Text>
        </Pressable>
        <View style={styles.heroContent}>
          <Text style={styles.artistName}>{name.toUpperCase()}</Text>
          {genres.length > 0 && (
            <View style={styles.genreRow}>
              {genres.map((g: string) => (
                <View key={g} style={styles.genreTag}>
                  <Text style={styles.genreTagText}>{g}</Text>
                </View>
              ))}
            </View>
          )}
          {setlistArtist?.disambiguation ? (
            <Text style={styles.artistOrigin}>
              {setlistArtist.disambiguation}
            </Text>
          ) : null}
        </View>
      </View>

      {/* Stats row */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={[styles.statVal, styles.accent]}>
            {popularity > 0 ? popularity : "—"}
          </Text>
          <Text style={styles.statLabel}>Popularity</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statVal}>
            {followers > 0 ? formatFollowers(followers) : "—"}
          </Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statVal}>
            {totalSetlists > 0 ? totalSetlists : "—"}
          </Text>
          <Text style={styles.statLabel}>Sets Logged</Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.actionRow}>
        <Pressable
          style={styles.btnPrimary}
          onPress={() => router.push("/(tabs)/log")}
        >
          <Text style={styles.btnPrimaryText}>✓ Mark as Seen</Text>
        </Pressable>
        <Pressable style={styles.btnSecondary}>
          <Text style={styles.btnSecondaryText}>♡ Want to See</Text>
        </Pressable>
      </View>

      {/* Last performance */}
      {lastSetlist && (
        <>
          <Text style={styles.sectionLabel}>🎤 Last Performance</Text>
          <View style={styles.lastCard}>
            <View style={styles.lastLeft}>
              <Text style={styles.lastFestival}>
                {formatSetlistEvent(lastSetlist)}
              </Text>
              <Text style={styles.lastDate}>
                {formatSetlistDate(lastSetlist.eventDate)}
              </Text>
              <Text style={styles.lastLocation}>
                {formatVenueLocation(lastSetlist)}
              </Text>
            </View>
            <View style={styles.lastRight}>
              <Text style={styles.lastScore}>
                {countSongs(lastSetlist)}
              </Text>
              <Text style={styles.lastScoreSub}>songs</Text>
            </View>
          </View>
        </>
      )}

      {/* Recent sets */}
      {recentSets.length > 0 && (
        <>
          <Text style={styles.sectionLabel}>Recent Sets</Text>
          {recentSets.map((set: Setlist, i: number) => (
            <View key={set.id} style={styles.setItem}>
              <View
                style={[
                  styles.setDot,
                  i === 0 && styles.setDotGold,
                  i === 1 && styles.setDotSilver,
                  i === 2 && styles.setDotBronze,
                ]}
              />
              <View style={styles.setBody}>
                <Text style={styles.setEvent}>{formatSetlistEvent(set)}</Text>
                <Text style={styles.setDetail}>
                  {formatVenueLocation(set)} · {formatSetlistDate(set.eventDate)}
                </Text>
              </View>
              <Text style={styles.setScore}>{countSongs(set)}</Text>
            </View>
          ))}
        </>
      )}

      {/* Album covers */}
      {albumCovers.length > 0 && (
        <>
          <Text style={styles.sectionLabel}>🎵 Albums</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photoScroll}
          >
            {albumCovers.map((url: string, i: number) => (
              <Image
                key={i}
                source={{ uri: url }}
                style={styles.photoCard}
                contentFit="cover"
              />
            ))}
          </ScrollView>
        </>
      )}

      {/* Setlist.fm link */}
      {setlistArtist?.url && (
        <View style={styles.sourceRow}>
          <Text style={styles.sourceText}>
            Setlist data from setlist.fm
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

function formatFollowers(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`;
  return String(n);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080808",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#080808",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  errorText: {
    fontSize: 16,
    color: "#f0ede8",
  },
  errorBack: {
    fontSize: 14,
    color: "#E8FF47",
    marginTop: 8,
  },
  hero: {
    height: 340,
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
    paddingBottom: 20,
  },
  artistName: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 58,
    color: "#fff",
    letterSpacing: 1,
    lineHeight: 62,
  },
  genreRow: {
    flexDirection: "row",
    gap: 6,
    marginTop: 8,
    marginBottom: 8,
    flexWrap: "wrap",
  },
  genreTag: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  genreTagText: {
    fontSize: 12,
    color: "rgba(255,255,255,0.65)",
  },
  artistOrigin: {
    fontSize: 13,
    color: "rgba(255,255,255,0.45)",
    marginTop: 2,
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
    paddingVertical: 14,
    alignItems: "center",
  },
  statDivider: {
    width: 0.5,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  statVal: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 22,
    color: "#f0ede8",
    letterSpacing: 1,
    lineHeight: 24,
  },
  accent: { color: "#E8FF47" },
  statLabel: {
    fontSize: 9,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginTop: 3,
  },
  actionRow: {
    flexDirection: "row",
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 14,
  },
  btnPrimary: {
    flex: 1,
    backgroundColor: "#E8FF47",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  btnPrimaryText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#000",
    letterSpacing: 0.4,
    lineHeight: 18,
    includeFontPadding: false,
  },
  btnSecondary: {
    flex: 1,
    backgroundColor: "#181818",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
  },
  btnSecondaryText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
    lineHeight: 18,
    includeFontPadding: false,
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
  lastCard: {
    marginHorizontal: 20,
    backgroundColor: "#111",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 0.5,
    borderColor: "rgba(255,255,255,0.08)",
  },
  lastLeft: {
    flex: 1,
  },
  lastFestival: {
    fontSize: 15,
    fontWeight: "700",
    color: "#f0ede8",
  },
  lastDate: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },
  lastLocation: {
    fontSize: 12,
    color: "#444",
    marginTop: 2,
  },
  lastRight: {
    alignItems: "center",
  },
  lastScore: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 40,
    color: "#E8FF47",
    lineHeight: 42,
  },
  lastScoreSub: {
    fontSize: 10,
    color: "#666",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  setItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderBottomWidth: 0.5,
    borderBottomColor: "rgba(255,255,255,0.08)",
  },
  setDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.14)",
    flexShrink: 0,
  },
  setDotGold: { backgroundColor: "#E8FF47" },
  setDotSilver: { backgroundColor: "rgba(232,255,71,0.5)" },
  setDotBronze: { backgroundColor: "rgba(232,255,71,0.25)" },
  setBody: { flex: 1 },
  setEvent: {
    fontSize: 14,
    fontWeight: "600",
    color: "#f0ede8",
  },
  setDetail: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  setScore: {
    fontFamily: "BebasNeue_400Regular",
    fontSize: 26,
    color: "#E8FF47",
  },
  photoScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  photoCard: {
    width: 160,
    height: 160,
    borderRadius: 12,
  },
  sourceRow: {
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 4,
    alignItems: "center",
  },
  sourceText: {
    fontSize: 11,
    color: "#333",
  },
});
