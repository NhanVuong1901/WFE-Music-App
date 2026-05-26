function Controls({
  isPlaying,
  playPause,
  nextSong,
  prevSong,
  replaySong,
  isMuted,
  toggleMute,
}) {
  return (
    <div className="musicControlers">
      <i className="fa-solid fa-redo musicControler" onClick={replaySong}></i>

      <i className="fa-solid fa-backward musicControler" onClick={prevSong}></i>

      {/* Play button: div tròn tím gradient, icon pause/play bên trong */}
      <div className="playBtn" onClick={playPause}>
        <i className={`fa-solid ${isPlaying ? "fa-pause" : "fa-play"}`}></i>
      </div>

      <i className="fa-solid fa-forward musicControler" onClick={nextSong}></i>

      <i
        className={`fa-solid ${
          isMuted ? "fa-volume-mute" : "fa-volume-up"
        } volumeBtn`}
        onClick={toggleMute}></i>
    </div>
  );
}

export default Controls;
