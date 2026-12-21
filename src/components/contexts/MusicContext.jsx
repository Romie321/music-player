import { createContext, useEffect, useState, useContext } from "react";

const MusicContext = createContext();

const songs = [
  {
    id: 1,
    title: "Cyberpunk",
    artist: "MrClaps",
    url: "/songs/cyberpunk-492562.mp3",
    duration: "2:24",
  },
  {
    id: 2,
    title: "Danger",
    artist: "MrClaps",
    url: "/songs/danger-492563.mp3",
    duration: "2:43",
  },
  {
    id: 3,
    title: "Game Show",
    artist: "MrClaps",
    url: "/songs/game-show-492564.mp3",
    duration: "2:24",
  },
  {
    id: 4,
    title: "Hard Rock",
    artist: "MrClaps",
    url: "/songs/hard-rock-492565.mp3",
    duration: "2:18",
  },
  {
    id: 5,
    title: "Hate",
    artist: "MrClaps",
    url: "/songs/hate-492566.mp3",
    duration: "2:26",
  },
  {
    id: 6,
    title: "Punk",
    artist: "MrClaps",
    url: "/songs/punk-492567.mp3",
    duration: "1:58",
  },
  {
    id: 7,
    title: "Scary",
    artist: "MrClaps",
    url: "/songs/scary-492568.mp3",
    duration: "0:46",
  },
  {
    id: 8,
    title: "This Heavy Metal",
    artist: "MrClaps",
    url: "/songs/this-heavy-metal-492569.mp3",
    duration: "2:09",
  },
];

export const MusicProvider = ({ children }) => {
  const allSongs = songs;
  const [currentTrack, setCurrentTrack] = useState(songs[0]);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);
  const [playlists, setPlaylists] = useState(() => {
    if (typeof window === "undefined") return [];

    try {
      const savedPlaylists = window.localStorage.getItem(
        "musicPlayerPlaylists",
      );
      return savedPlaylists ? JSON.parse(savedPlaylists) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (playlists.length > 0) {
      localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlists));
    } else {
      localStorage.removeItem("musicPlayerPlaylists");
    }
  }, [playlists]);

  const handlePlaySong = (song, index) => {
    setCurrentTrack(song);
    setCurrentTrackIndex(index);
    setIsPlaying(false);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = (prev + 1) % allSongs.length;
      setCurrentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => {
      const nextIndex = prev === 0 ? allSongs - 1 : prev - 1;
      currentTrack(allSongs[nextIndex]);
      return nextIndex;
    });
    setIsPlaying(false);
  };

  const formatTime = (time) => {
    if (isNaN(time) || time === undefined) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const createPlaylist = (name) => {
    const newPlaylist = {
      id: Date.now(),
      name,
      songs: [],
    };

    setPlaylists((prev) => [...prev, newPlaylist]);
  };

  const deletePlaylist = (playlistId) => {
    setPlaylists((prev) =>
      prev.filter((playlist) => playlist.id !== playlistId),
    );
  };

  const addSongToPlaylist = (playlistId, song) => {
    setPlaylists((prev) =>
      prev.map((playlist) => {
        if (playlist.id === playlistId) {
          return { ...playlist, songs: [...playlist.songs, song] };
        } else {
          return playlist;
        }
      }),
    );
  };

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return (
    <MusicContext.Provider
      value={{
        allSongs,
        handlePlaySong,
        currentTrack,
        currentTrackIndex,
        currentTime,
        formatTime,
        duration,
        setDuration,
        nextTrack,
        prevTrack,
        play,
        pause,
        isPlaying,
        volume,
        setVolume,
        createPlaylist,
        playlists,
        addSongToPlaylist,
        deletePlaylist,
        setCurrentTime,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useMusic = () => {
  const contextValue = useContext(MusicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used inside of MusicProvider");
  }
  return contextValue;
};
