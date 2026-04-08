import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ArtistCache } from "@/types";
import { searchSpotifyArtist, getSpotifyArtistAlbumCovers } from "@/lib/spotify";
import { searchSetlistArtist, getArtistSetlists } from "@/lib/setlistfm";
import { getArtistFanart } from "@/lib/fanart";

const CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 1 week

function slugToSearchName(slug: string): string {
  return slug.replaceAll("-", " ");
}

function isFresh(entry: ArtistCache): boolean {
  return (
    entry.fetchedAt !== null && Date.now() - entry.fetchedAt < CACHE_TTL_MS
  );
}

const EMPTY_CACHE: Omit<ArtistCache, "loading" | "error"> = {
  spotify: null,
  setlistArtist: null,
  setlists: [],
  totalSetlists: 0,
  albumCovers: [],
  spotifyAlbumCovers: [],
  artistBackgrounds: [],
  fetchedAt: null,
};

interface ArtistStore {
  cache: Record<string, ArtistCache>;
  fetchArtist: (slug: string) => Promise<void>;
}

export const useArtistStore = create<ArtistStore>()(
  persist(
    (set, get) => ({
      cache: {},

      fetchArtist: async (slug: string) => {
        const existing = get().cache[slug];

        // Skip if currently loading or data is still fresh
        if (existing?.loading) return;
        if (existing && isFresh(existing)) return;

        set((state) => ({
          cache: {
            ...state.cache,
            [slug]: { ...EMPTY_CACHE, loading: true, error: null },
          },
        }));

        try {
          const searchName = slugToSearchName(slug);

          const [spotify, setlistArtist] = await Promise.all([
            searchSpotifyArtist(searchName),
            searchSetlistArtist(searchName),
          ]);

          let setlists: ArtistCache["setlists"] = [];
          let totalSetlists = 0;
          let albumCovers: string[] = [];
          let spotifyAlbumCovers: string[] = [];
          let artistBackgrounds: string[] = [];

          // Fetch setlists + fanart (needs mbid) and Spotify albums (needs spotify id) in parallel
          await Promise.all([
            setlistArtist?.mbid
              ? getArtistSetlists(setlistArtist.mbid).then((data) => {
                  setlists = data.setlist ?? [];
                  totalSetlists = data.total ?? 0;
                })
              : Promise.resolve(),
            setlistArtist?.mbid
              ? getArtistFanart(setlistArtist.mbid).then((fanart) => {
                  albumCovers = fanart.albumCovers;
                  artistBackgrounds = fanart.artistBackgrounds;
                })
              : Promise.resolve(),
            spotify?.id
              ? getSpotifyArtistAlbumCovers(spotify.id).then((covers) => {
                  spotifyAlbumCovers = covers;
                })
              : Promise.resolve(),
          ]);

          set((state) => ({
            cache: {
              ...state.cache,
              [slug]: {
                spotify,
                setlistArtist,
                setlists,
                totalSetlists,
                albumCovers,
                spotifyAlbumCovers,
                artistBackgrounds,
                fetchedAt: Date.now(),
                loading: false,
                error: null,
              },
            },
          }));
        } catch (e: any) {
          set((state) => ({
            cache: {
              ...state.cache,
              [slug]: {
                ...EMPTY_CACHE,
                loading: false,
                error: e.message ?? "Failed to load artist",
              },
            },
          }));
        }
      },
    }),
    {
      name: "setlist-artist-cache",
      storage: createJSONStorage(() => AsyncStorage),
      // Only persist the cache, not loading/error state
      partialize: (state) => ({
        cache: Object.fromEntries(
          Object.entries(state.cache)
            .filter(([, v]) => v.fetchedAt !== null)
            .map(([k, v]) => [k, { ...v, loading: false, error: null }])
        ),
      }),
    }
  )
);
