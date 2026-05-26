import Controls from "./Controls";
import "../App.css";

function MusicPlayer({
  currentSong,
  isPlaying,
  currentTime,
  duration,
  audioProgress,
  changeProgress,
  playPause,
  nextSong,
  prevSong,
  replaySong,
  isMuted,
  toggleMute,
  favorites,
  toggleFavorite,
  volume,
  changeVolume,
}) {
  // Tính % để fill màu tím đến đúng vị trí thumb
  const filled = isNaN(audioProgress)
    ? 0
    : Math.min(Math.max(audioProgress, 0), 100);

  const progressStyle = {
    background: `linear-gradient(
      to right,
      #9928ee 0%,
      #9928ee ${filled}%,
      rgba(255,255,255,0.20) ${filled}%,
      rgba(255,255,255,0.20) 100%
    )`,
  };

  const volumeFilled = volume * 100;

  const volumeStyle = {
    background: `linear-gradient(
    to right,
    #9928ee 0%,
    #9928ee ${volumeFilled}%,
    rgba(255,255,255,0.20) ${volumeFilled}%,
    rgba(255,255,255,0.20) 100%
  )`,
  };

  return (
    <div className="music-Container">
      <div className="musicInfo">
        <p className="musicPlayer">Music Player</p>

        <p className="music-Head-Name">{currentSong.songName}</p>

        <p className="music-Artist-Name">{currentSong.songArtist}</p>

        <div className="favoriteWrapper">
          <i
            className={`fa-heart ${
              favorites.includes(currentSong.id) ? "fa-solid" : "fa-regular"
            }`}
            onClick={() => toggleFavorite(currentSong.id)}></i>
        </div>

        {/* THÊM avatarWrapper */}
        <div className="avatarWrapper">
          <img
            src={currentSong.songAvatar}
            className={isPlaying ? "playing" : ""}
            alt="song avatar"
            id="songAvatar"
          />
        </div>
      </div>

      <div className="musicTimerDiv">
        <p>{currentTime}</p>
        <p>{duration}</p>
      </div>

      {/* Progress bar với style động theo audioProgress */}
      <input
        type="range"
        className="musicProgressBar"
        value={audioProgress}
        onChange={changeProgress}
        style={progressStyle}
      />

      <Controls
        isPlaying={isPlaying}
        playPause={playPause}
        nextSong={nextSong}
        prevSong={prevSong}
        replaySong={replaySong}
        isMuted={isMuted}
        toggleMute={toggleMute}
      />
      <div className="volumeContainer">
        <i
          className={`fa-solid ${
            isMuted ? "fa-volume-mute" : "fa-volume-up"
          }`}></i>

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={changeVolume}
          className="volumeSlider"
          style={volumeStyle}
        />
      </div>
    </div>
  );
}

export default MusicPlayer;
