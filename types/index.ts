export interface SpotifyImage {
  url: string
  width: number
  height: number
}

export interface SpotifyArtist {
  id: string
  name: string
  genres: string[]
  images: SpotifyImage[]
  popularity: number
  followers: { total: number }
}

export interface SetlistVenue {
  name: string
  city: {
    name: string
    stateCode?: string
    country: { name: string; code: string }
  }
}

export interface SetlistSong {
  name: string
  cover?: { name: string }
}

export interface Setlist {
  id: string
  eventDate: string // "DD-MM-YYYY"
  artist: { mbid: string; name: string }
  venue: SetlistVenue
  tour?: { name: string }
  sets: { set: Array<{ song: SetlistSong[] }> }
  url: string
}

export interface SetlistFmArtist {
  mbid: string
  name: string
  disambiguation: string
  url: string
}

export interface ArtistCache {
  spotify: SpotifyArtist | null
  setlistArtist: SetlistFmArtist | null
  setlists: Setlist[]
  totalSetlists: number
  albumCovers: string[]       // from Fanart.tv
  spotifyAlbumCovers: string[] // from Spotify
  artistBackgrounds: string[]
  fetchedAt: number | null  // unix ms — null means not yet fetched
  loading: boolean
  error: string | null
}
