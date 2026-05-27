import { useEffect, useState } from "react";

import "./App.css";

import musicAPI from "./data/MusicData";

import useAudioPlayer from "./hooks/useAudioPlayer";

import MusicPlayer from "./components/MusicPlayer";

import Playlist from "./components/Playlist";

function App() {
  const [songs, setSongs] = useState(musicAPI);

  const [favorites, setFavorites] = useState([]);

  const [isPlaylistVisible, setIsPlaylistVisible] = useState(false);

  const [isFavoriteVisible, setIsFavoriteVisible] = useState(false);

  const {
    audioRef,
    currentSong,
    isPlaying,
    audioProgress,
    currentTime,
    duration,
    isMuted,
    volume,
    playPause,
    nextSong,
    prevSong,
    selectSong,
    updateProgress,
    changeProgress,
    replaySong,
    toggleMute,
    changeVolume,
  } = useAudioPlayer(songs);

  useEffect(() => {
    const savedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedFavorites);
  }, []);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (songId) => {
    setFavorites((prev) => {
      if (prev.includes(songId)) {
        return prev.filter((id) => id !== songId);
      }

      return [...prev, songId];
    });
  };

  const favoriteSongs = songs.filter((song) => favorites.includes(song.id));

  const handleUploadSong = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const newSong = {
      id: crypto.randomUUID(),
      songName: file.name,
      songArtist: "Unknown Artist",
      songSrc: URL.createObjectURL(file),
      songAvatar: songs[0].songAvatar,
    };

    setSongs((prev) => [...prev, newSong]);
  };

  const vidArray = [
    "./assets/Videos/video1.mp4",
    "./assets/Videos/video2.mp4",
    "./assets/Videos/video3.mp4",
  ];

  return (
    <div className="container">
      <audio
        src={currentSong.songSrc}
        ref={audioRef}
        onEnded={nextSong}
        onTimeUpdate={updateProgress}
      />

      <video
        src={vidArray[0]}
        loop
        muted
        autoPlay
        className="backgroundVideo"
      />

      <div className="blackScreen"></div>

      <MusicPlayer
        audioRef={audioRef}
        currentSong={currentSong}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        audioProgress={audioProgress}
        changeProgress={changeProgress}
        playPause={playPause}
        nextSong={nextSong}
        prevSong={prevSong}
        replaySong={replaySong}
        isMuted={isMuted}
        toggleMute={toggleMute}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        volume={volume}
        changeVolume={changeVolume}
      />

      {isPlaylistVisible && (
        <Playlist
          songs={songs}
          onSelectSong={selectSong}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      )}

      {favoriteSongs.length > 0 && isFavoriteVisible && (
        <Playlist
          title="Favorites"
          songs={favoriteSongs}
          onSelectSong={selectSong}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
        />
      )}

      {favoriteSongs.length > 0 && (
        <div
          className="favoritePlaylistBtn"
          onClick={() => {
            setIsFavoriteVisible(!isFavoriteVisible);
            setIsPlaylistVisible(false);
          }}>
          Favorites
        </div>
      )}

      <div
        className="playlistBtn"
        onClick={() => {
          setIsPlaylistVisible(!isPlaylistVisible);
          setIsFavoriteVisible(false);
        }}>
        Playlist
      </div>

      <label className="uploadBtn">
        Upload Music
        <input
          type="file"
          accept="audio/*"
          hidden
          onChange={handleUploadSong}
        />
      </label>
    </div>
  );
}

export default App;
