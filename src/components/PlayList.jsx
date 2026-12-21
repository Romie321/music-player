import { useState } from "react";
import { useMusic } from "./contexts/MusicContext";

export const PlayList = () => {
  const [newPlaylistName, setNewPlayListName] = useState("");
  const [selectPlaylist, setSelectPlaylist] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const {
    playlists,
    createPlaylist,
    allSongs,
    currentTrackIndex,
    handlePlaySong,
    deletePlaylist,
    addSongToPlaylist,
  } = useMusic();

  const filteredSongs = allSongs.filter((song) => {
    const matches =
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase());

    const isAlreadyInPlaylist = selectPlaylist?.songs.some(
      (playlistSong) => playlistSong.id === song.id,
    );

    return matches && !isAlreadyInPlaylist;
  });

  const handleCreatePlaylist = () => {
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim());
      setNewPlayListName("");
    }
  };

  const handleAddSong = (song) => {
    if (selectPlaylist) {
      addSongToPlaylist(selectPlaylist.id, song);
      setSearchQuery("");
      setShowDropdown(false);
    }
  };

  const handlePlayFromPlaylist = (song) => {
    const globalIndex = allSongs.findIndex((s) => s.id === song.id);
    handlePlaySong(song, globalIndex);
  };

  const deletePlaylistConfirmation = (playlist) => {
    if (window.confirm(`Are you sure you want to delete "${playlist.name}"?`)) {
      deletePlaylist(playlist.id);
    }
  };

  return (
    <div className="playlists">
      <h2>Playlists</h2>
      <div className="create-playlist">
        <h3>Create New Playlist</h3>
        <div className="playlist-form">
          <input
            type="text"
            placeholder="Playlist name..."
            className="playlist-input"
            onChange={(e) => setNewPlayListName(e.target.value)}
            value={newPlaylistName}
          />
          <button className="create-btn" onClick={handleCreatePlaylist}>
            Create
          </button>
        </div>
      </div>
      <div className="playlists-list">
        {playlists.length === 0 ? (
          <p className="empty-message">No playlists have been created yet.</p>
        ) : (
          playlists.map((playlist) => (
            <div className="playlist-item" key={playlist.id}>
              <div className="playlist-header">
                <h3>{playlist.name}</h3>
                <div className="playlist-actions">
                  <button
                    className="delete-playlist-btn"
                    onClick={() => deletePlaylistConfirmation(playlist)}
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="add-song-section">
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search for songs to add..."
                    value={
                      selectPlaylist?.id === playlist.id ? searchQuery : ""
                    }
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSelectPlaylist(playlist);
                      setShowDropdown(e.target.value.length > 0);
                    }}
                    onFocus={(e) => {
                      setSelectPlaylist(playlist);
                      setShowDropdown(e.target.value.length > 0);
                    }}
                    className="song-search-input"
                  />
                  {selectPlaylist?.id === playlist.id && showDropdown && (
                    <div className="song-dropdown">
                      {filteredSongs.length === 0 ? (
                        <div className="dropdown-item no-results">
                          No songs found.
                        </div>
                      ) : (
                        filteredSongs.slice(0, 5).map((song) => (
                          <div
                            key={song.id}
                            className="dropdown-item"
                            onClick={() => handleAddSong(song)}
                          >
                            <span className="song-title">{song.title}</span>
                            <span className="song-artist">{song.artist}</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="playlist-song">
                {playlist.songs.length === 0 ? (
                  <p>No songs are in this playlist.</p>
                ) : (
                  playlist.songs.map((song) => (
                    <div
                      className={`playlist-song ${currentTrackIndex === allSongs.findIndex((s) => s.id === song.id) ? "active" : ""}`}
                      key={song.id}
                      onClick={() => handlePlayFromPlaylist(song)}
                    >
                      <div className="song-info">
                        <span className="song-title">{song.title}</span>
                        <span className="song-artist">{song.artist}</span>
                      </div>
                      <span className="song-duration">{song.duration}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
