import { useEffect, useMemo, useRef, useState } from "react";
import Controls from "./Controls";
import "../App.css";

function MusicPlayer({
  audioRef,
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
  const [showLyrics, setShowLyrics] = useState(false);

  const lyricsRef = useRef([]);

  // =========================
  // PROGRESS STYLE
  // =========================

  const filled = useMemo(() => {
    return isNaN(audioProgress) ? 0 : Math.min(Math.max(audioProgress, 0), 100);
  }, [audioProgress]);

  const progressStyle = {
    background: `linear-gradient(
      to right,
      #9928ee 0%,
      #9928ee ${filled}%,
      rgba(255,255,255,0.15) ${filled}%,
      rgba(255,255,255,0.15) 100%
    )`,
  };

  // =========================
  // VOLUME STYLE
  // =========================

  const volumeFilled = volume * 100;

  const volumeStyle = {
    background: `linear-gradient(
      to right,
      #9928ee 0%,
      #9928ee ${volumeFilled}%,
      rgba(255,255,255,0.15) ${volumeFilled}%,
      rgba(255,255,255,0.15) 100%
    )`,
  };

  // =========================
  // CURRENT LYRIC
  // =========================

  const currentLyricIndex = useMemo(() => {
    if (!currentSong?.lyrics?.length) return -1;

    const currentSec = audioRef?.current?.currentTime || 0;

    const index = currentSong.lyrics.findIndex((line, i) => {
      const nextLine = currentSong.lyrics[i + 1];

      return (
        currentSec >= line.time && (!nextLine || currentSec < nextLine.time)
      );
    });

    return index;
  }, [audioProgress, currentSong, audioRef]);

  // =========================
  // AUTO SCROLL
  // =========================

  useEffect(() => {
    lyricsRef.current = [];
  }, [currentSong]);

  const isFavorite = favorites.includes(currentSong.id);

  return (
    <div className="music-Container">
      {/* INFO */}

      <div className="musicInfo">
        <p className="musicPlayer">Music Player</p>

        <p className="music-Head-Name">{currentSong.songName}</p>

        <p className="music-Artist-Name">{currentSong.songArtist}</p>

        <div className="favoriteWrapper">
          <i
            className={`fa-heart ${isFavorite ? "fa-solid" : "fa-regular"}`}
            onClick={() => toggleFavorite(currentSong.id)}></i>
        </div>

        <div className="avatarWrapper">
          <img
            src={currentSong.songAvatar}
            alt="song avatar"
            id="songAvatar"
            className={isPlaying ? "playing" : ""}
          />
        </div>
      </div>

      {/* TIMER */}

      <div className="musicTimerDiv">
        <p>{currentTime}</p>
        <p>{duration}</p>
      </div>

      {/* PROGRESS */}

      <input
        type="range"
        className="musicProgressBar"
        value={audioProgress}
        onChange={changeProgress}
        style={progressStyle}
      />

      {/* CONTROLS */}

      <Controls
        isPlaying={isPlaying}
        playPause={playPause}
        nextSong={nextSong}
        prevSong={prevSong}
        replaySong={replaySong}
        isMuted={isMuted}
        toggleMute={toggleMute}
      />

      {/* LYRIC BUTTON */}

      {currentSong.lyrics && (
        <div className="lyricsToggleWrapper">
          <button
            className={`lyricsBtn ${showLyrics ? "activeLyricsBtn" : ""}`}
            onClick={() => setShowLyrics(!showLyrics)}>
            <i className="fa-solid fa-microphone-lines"></i>
          </button>
        </div>
      )}

      {/* LYRICS */}

      {currentSong.lyrics && (
        <div
          className={`lyricsSidePanel ${showLyrics ? "showLyricsPanel" : ""}`}>
          <div className="lyricsPanelHeader">
            <i className="fa-solid fa-microphone-lines"></i>
            <span>Lyrics</span>
          </div>

          <div className="lyricsContainer modernLyrics">
            {currentSong.lyrics
              .slice(Math.max(currentLyricIndex - 2, 0), currentLyricIndex + 3)
              .map((line, index) => {
                const realIndex = Math.max(currentLyricIndex - 2, 0) + index;

                const distance = Math.abs(realIndex - currentLyricIndex);

                return (
                  <p
                    key={realIndex}
                    className={`
                lyricLine
                ${distance === 0 ? "activeLyric" : ""}
                ${distance === 1 ? "nearLyric" : ""}
                ${distance === 2 ? "farLyric" : ""}
              `}>
                    {line.text}
                  </p>
                );
              })}
          </div>
        </div>
      )}

      {/* VOLUME */}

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
