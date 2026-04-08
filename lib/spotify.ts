import { SpotifyArtist } from "@/types";

const CLIENT_ID = process.env.EXPO_PUBLIC_SPOTIFY_CLIENT_ID!;
const CLIENT_SECRET = process.env.EXPO_PUBLIC_SPOTIFY_CLIENT_SECRET!;
const BASE = "https://api.spotify.com/v1";

let cachedToken: { token: string; expiresAt: number } | null = null;

async function getToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) {
    return cachedToken.token;
  }

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=client_credentials&client_id=${CLIENT_ID}&client_secret=${CLIENT_SECRET}`,
  });

  if (!res.ok) throw new Error("Failed to get Spotify token");

  const data = await res.json();
  cachedToken = {
    token: data.access_token,
    expiresAt: Date.now() + (data.expires_in - 60) * 1000,
  };
  return cachedToken.token;
}

export async function searchSpotifyArtist(
  name: string
): Promise<SpotifyArtist | null> {
  const token = await getToken();
  const res = await fetch(
    `${BASE}/search?q=${encodeURIComponent(name)}&type=artist&limit=1`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) throw new Error("Spotify search failed");

  const data = await res.json();
  return data.artists?.items?.[0] ?? null;
}

export async function getSpotifyArtist(
  id: string
): Promise<SpotifyArtist | null> {
  const token = await getToken();
  const res = await fetch(`${BASE}/artists/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) return null;
  return res.json();
}

// Returns the largest cover image URL for each album, deduplicated
export async function getSpotifyArtistAlbumCovers(
  spotifyId: string
): Promise<string[]> {
  const token = await getToken();
  const res = await fetch(
    `${BASE}/artists/${spotifyId}/albums?include_groups=album,single&limit=50&market=US`,
    { headers: { Authorization: `Bearer ${token}` } }
  );

  if (!res.ok) return [];

  const data = await res.json();
  const seen = new Set<string>();
  const covers: string[] = [];

  for (const album of data.items ?? []) {
    const url = album.images?.[0]?.url;
    if (url && !seen.has(url)) {
      seen.add(url);
      covers.push(url);
    }
  }

  return covers;
}
