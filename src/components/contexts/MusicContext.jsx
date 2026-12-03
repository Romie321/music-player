import { createContext, useEffect, useState } from "react";

const MusicContext = createContext();

export const MusicProvider = ({ children }) => {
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
    const [allSongs, setAllSongs] = useState(songs);
    const [currentTrack, setCurrentTrack] = useState(songs[0]);
    const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [volume, setVolume] = useState(1);
    const [playlist, setPlaylist] = useState([]);

    useEffect(() => {
      const savedPlaylists = localStorage.getItem("musicPlayerPlaylists");
      if (savedPlaylists) {
        const playlists = JSON.parse(savedPlaylists);
        setPlaylist(playlists);
      }
    }, []);

    useEffect(() => {
      if (playlist.length > 0) {
        localStorage.setItem("musicPlayerPlaylists", JSON.stringify(playlist));
      } else {
        localStorage.removeItem("musicPlayerPlaylists");
      }
    }, [playlist]);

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
      return `${minutes} : ${seconds.toString.padStart(2, "0")}`;
    };

    const createPlaylist = (name) => {
      const newPlaylist = {
        id: Date.now(),
        name,
        songs: [],
      };

      setPlaylist((prev) => [...prev, newPlaylist]);
    };

    const deletePlaylist = (playlistId) => {
      setPlaylist((prev) =>
        prev.filter((playlist) => playlist.id !== playlistId),
      );
    };

    const addSongToPlaylist = (playlistId, song) => {
      setPlayList((prev) =>
        prev.map((playlist) => {
          if (playlist.id === playlistId) {
            return { ...playlist, song: [...playlist.songs, song] };
          } else {
            return playlist;
          }
        }),
      );
    };

    const play = setIsPlaying(true);
    const pause = setIsPlaying(false);
  };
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
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const contextValue = useContext(musicContext);
  if (!contextValue) {
    throw new Error("useMusic must be used inside of MusicProvider");
  }
  return contextValue;
};
