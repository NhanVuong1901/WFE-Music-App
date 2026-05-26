function Playlist({
  title = "Playlist",
  songs,
  onSelectSong,
  favorites,
  toggleFavorite,
}) {
  return (
    <div className="playlist">
      <h1>{title}</h1>

      <div className="song-list">
        {songs.map((song) => (
          <div
            key={song.id}
            className="song-item"
            onClick={() => onSelectSong(song)}>
            <img src={song.songAvatar} alt={song.songName} />

            <div className="songDetails">
              <p className="songName">{song.songName}</p>

              <p className="songArtist">{song.songArtist}</p>
            </div>

            <i
              className={`fa-heart favoriteIcon ${
                favorites.includes(song.id) ? "fa-solid" : "fa-regular"
              }`}
              onClick={(e) => {
                e.stopPropagation();

                toggleFavorite(song.id);
              }}></i>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Playlist;
