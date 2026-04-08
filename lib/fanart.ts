const API_KEY = process.env.EXPO_PUBLIC_FANART_API_KEY!;
const BASE = "https://webservice.fanart.tv/v3/music";

export interface FanartData {
  albumCovers: string[];
  artistBackgrounds: string[];
}

export async function getArtistFanart(mbid: string): Promise<FanartData> {
  const res = await fetch(`${BASE}/${mbid}?api_key=${API_KEY}`);

  if (!res.ok) return { albumCovers: [], artistBackgrounds: [] };

  const data = await res.json();

  const albumCovers: string[] = [];
  for (const album of Object.values(data.albums ?? {})) {
    const covers = (album as any).albumcover ?? [];
    for (const cover of covers) {
      albumCovers.push(cover.url);
    }
  }

  const artistBackgrounds: string[] = (data.artistbackground ?? []).map(
    (b: any) => b.url
  );

  return { albumCovers, artistBackgrounds };
}
