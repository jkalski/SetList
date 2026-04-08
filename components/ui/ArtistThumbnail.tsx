import { useEffect } from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useArtistStore } from "@/store/artistStore";

interface Props {
  readonly slug: string;
  readonly colors: readonly [string, string] | readonly [string, string, string];
  readonly style?: ViewStyle;
  readonly useBackground?: boolean;
}

export function ArtistThumbnail({ slug, colors, style, useBackground }: Props) {
  const { cache, fetchArtist } = useArtistStore();

  useEffect(() => {
    fetchArtist(slug);
  }, [slug]);

  const data = cache[slug];

  // Stable "random" index derived from slug so it doesn't change on re-render
  const slugHash = slug.split("").reduce((acc, c) => acc + (c.codePointAt(0) ?? 0), 0);

  let imageUrl: string | null = null;
  if (useBackground) {
    imageUrl =
      data?.artistBackgrounds?.[0] ??
      data?.albumCovers?.[0] ??
      data?.spotify?.images?.[0]?.url ??
      null;
  } else {
    const allCovers = [
      ...(data?.spotifyAlbumCovers ?? []),
      ...(data?.albumCovers ?? []),
    ];
    imageUrl =
      allCovers.length > 0
        ? allCovers[slugHash % allCovers.length]
        : (data?.spotify?.images?.[0]?.url ?? null);
  }

  if (imageUrl) {
    return (
      <Image
        source={{ uri: imageUrl }}
        style={[styles.fill, style]}
        contentFit="cover"
      />
    );
  }

  return (
    <LinearGradient
      colors={colors as [string, string]}
      style={[styles.fill, style]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    />
  );
}

const styles = StyleSheet.create({
  fill: {
    width: "100%",
    height: "100%",
  },
});
