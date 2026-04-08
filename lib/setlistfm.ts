import { SetlistFmArtist, Setlist } from "@/types";

const API_KEY = process.env.EXPO_PUBLIC_SETLISTFM_API_KEY!;
const BASE = "https://api.setlist.fm/rest/1.0";

const headers = {
  "x-api-key": API_KEY,
  Accept: "application/json",
};

export async function searchSetlistArtist(
  name: string
): Promise<SetlistFmArtist | null> {
  const res = await fetch(
    `${BASE}/search/artists?artistName=${encodeURIComponent(name)}&p=1&sort=relevance`,
    { headers }
  );

  if (!res.ok) throw new Error("Setlist.fm artist search failed");

  const data = await res.json();
  return data.artist?.[0] ?? null;
}

export interface SetlistsResponse {
  setlist: Setlist[];
  total: number;
  page: number;
  itemsPerPage: number;
}

export async function getArtistSetlists(
  mbid: string,
  page = 1
): Promise<SetlistsResponse> {
  const res = await fetch(`${BASE}/artist/${mbid}/setlists?p=${page}`, {
    headers,
  });

  if (!res.ok) throw new Error("Setlist.fm setlists fetch failed");

  return res.json();
}

// Parse "DD-MM-YYYY" from setlist.fm into a readable string
export function formatSetlistDate(eventDate: string): string {
  const [day, month, year] = eventDate.split("-");
  const date = new Date(`${year}-${month}-${day}`);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Get a short location string from a setlist venue
export function formatVenueLocation(setlist: Setlist): string {
  const { city } = setlist.venue;
  const parts = [city.name];
  if (city.stateCode) parts.push(city.stateCode);
  else parts.push(city.country.name);
  return parts.join(", ");
}

// Get the event/show name — prefers tour name, falls back to venue name
export function formatSetlistEvent(setlist: Setlist): string {
  return setlist.tour?.name ?? setlist.venue.name;
}

// Count total songs across all sets in a setlist
export function countSongs(setlist: Setlist): number {
  return setlist.sets.set.reduce((acc, s) => acc + s.song.length, 0);
}
