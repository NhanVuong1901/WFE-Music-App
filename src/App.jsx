import { useRef, useState } from "react";
import "./App.css";
import musicAPI from "./MusicData";

function App() {
  // Lấy bài đầu tiên từ musicAPI làm mặc định
  const [currentMusicDetails, setCurrentMusicDetails] = useState(musicAPI[0]);

  // UseStates Variables
  const [audioProgress, setAudioProgress] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [musicIndex, setMusicIndex] = useState(0);
  const [musicTotalLength, setMusicTotalLength] = useState("05 : 38");
  const [musicCurrentTime, setMusicCurrentTime] = useState("00 : 00");
  const [videoIndex, setVideoIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaylistVisible, setIsPlaylistVisible] = useState(false);

  const currentAudio = useRef();

  const togglePlaylist = () => {
    setIsPlaylistVisible(!isPlaylistVisible);
  };

  const handlePlaylistItemClick = (selectedSong) => {
    const index = musicAPI.findIndex((song) => song.id === selectedSong.id);

    if (index !== -1) {
      setMusicIndex(index);
      updateCurrentMusicDetails(index);
    }

    setIsPlaylistVisible(false);
  };

  const handleMusicProgressBar = (e) => {
    setAudioProgress(e.target.value);

    currentAudio.current.currentTime =
      (e.target.value * currentAudio.current.duration) / 100;
  };

  // Change Avatar Class
  let avatarClass = ["objectFitCover", "objectFitContain", "none"];
  const [avatarClassIndex, setAvatarClassIndex] = useState(0);

  const handleAvatar = () => {
    if (avatarClassIndex >= avatarClass.length - 1) {
      setAvatarClassIndex(0);
    } else {
      setAvatarClassIndex(avatarClassIndex + 1);
    }
  };

  // Play Audio Function
  const handleAudioPlay = () => {
    if (!currentAudio.current) return;

    if (currentAudio.current.paused) {
      currentAudio.current.play();
      setIsAudioPlaying(true);
    } else {
      currentAudio.current.pause();
      setIsAudioPlaying(false);
    }
  };

  const handleNextSong = () => {
    let nextIndex = musicIndex >= musicAPI.length - 1 ? 0 : musicIndex + 1;
    setMusicIndex(nextIndex);
    updateCurrentMusicDetails(nextIndex);
  };

  const handlePrevSong = () => {
    let prevIndex = musicIndex === 0 ? musicAPI.length - 1 : musicIndex - 1;
    setMusicIndex(prevIndex);
    updateCurrentMusicDetails(prevIndex);
  };

  // Cập nhật bài hát hiện tại
  const updateCurrentMusicDetails = (number) => {
    let musicObject = musicAPI[number];

    setCurrentMusicDetails(musicObject);

    setTimeout(() => {
      currentAudio.current.play();
      setIsAudioPlaying(true);
    }, 100);
  };

  const handleAudioUpdate = () => {
    let minutes = Math.floor(currentAudio.current.duration / 60);
    let seconds = Math.floor(currentAudio.current.duration % 60);

    let musicTotalLength0 = `${minutes < 10 ? `0${minutes}` : minutes} : ${
      seconds < 10 ? `0${seconds}` : seconds
    }`;

    setMusicTotalLength(musicTotalLength0);

    let currentMin = Math.floor(currentAudio.current.currentTime / 60);
    let currentSec = Math.floor(currentAudio.current.currentTime % 60);

    let musicCurrentT = `${currentMin < 10 ? `0${currentMin}` : currentMin} : ${
      currentSec < 10 ? `0${currentSec}` : currentSec
    }`;

    setMusicCurrentTime(musicCurrentT);

    const progress = parseInt(
      (currentAudio.current.currentTime / currentAudio.current.duration) * 100
    );

    setAudioProgress(isNaN(progress) ? 0 : progress);
  };

  const vidArray = [
    "./assets/Videos/video1.mp4",
    "./assets/Videos/video2.mp4",
    "./assets/Videos/video3.mp4",
    "./assets/Videos/video4.mp4",
    "./assets/Videos/video5.mp4",
    "./assets/Videos/video6.mp4",
  ];

  const handleChangeBackground = () => {
    if (videoIndex >= vidArray.length - 1) {
      setVideoIndex(0);
    } else {
      setVideoIndex(videoIndex + 1);
    }
  };

  // Fix mute
  const handleMute = () => {
    const newMuteState = !isMuted;
    setIsMuted(newMuteState);
    currentAudio.current.muted = newMuteState;
  };

  const handleReplay = () => {
    if (currentAudio.current) {
      currentAudio.current.currentTime = 0;
      currentAudio.current.play();
      setIsAudioPlaying(true);
    }
  };

  return (
    <>
      <div className="container">
        {/* Audio dùng songSrc động */}
        <audio
          src={currentMusicDetails.songSrc}
          ref={currentAudio}
          onEnded={handleNextSong}
          onTimeUpdate={handleAudioUpdate}></audio>

        <video
          src={vidArray[videoIndex]}
          loop
          muted
          autoPlay
          className="backgroundVideo"></video>

        <div className="blackScreen"></div>

        <div className="music-Container">
          <div className="musicInfo">
            <p className="musicPlayer">Music Player</p>

            <p className="music-Head-Name">{currentMusicDetails.songName}</p>

            <p className="music-Artist-Name">
              {currentMusicDetails.songArtist}
            </p>

            {/* Avatar hiện đúng */}
            <img
              src={currentMusicDetails.songAvatar}
              className={`${avatarClass[avatarClassIndex]} ${
                isAudioPlaying ? "playing" : ""
              }`}
              onClick={handleAvatar}
              alt="song Avatar"
              id="songAvatar"
            />
          </div>

          <div className="musicTimerDiv">
            <p className="musicCurrentTime">{musicCurrentTime}</p>
            <p className="musicTotalLenght">{musicTotalLength}</p>
          </div>

          <input
            type="range"
            name="musicProgressBar"
            className="musicProgressBar"
            value={audioProgress}
            onChange={handleMusicProgressBar}
          />

          <div className="musicControlers">
            <i
              className="fa-solid fa-redo musicControler"
              onClick={handleReplay}></i>

            <i
              className="fa-solid fa-backward musicControler"
              onClick={handlePrevSong}></i>

            <i
              className={`fa-solid ${
                isAudioPlaying ? "fa-pause-circle" : "fa-circle-play"
              } playBtn`}
              onClick={handleAudioPlay}></i>

            <i
              className="fa-solid fa-forward musicControler"
              onClick={handleNextSong}></i>

            <i
              className={`fa-solid ${
                isMuted ? "fa-volume-mute" : "fa-volume-up"
              } volumeBtn`}
              onClick={handleMute}></i>
          </div>
        </div>

        {/* <div className="changeBackBtn" onClick={handleChangeBackground}>
          Change Background
        </div> */}

        {isPlaylistVisible && (
          <div className="playlist">
            <h1>Playlist</h1>

            <div className="song-list">
              {musicAPI.map((song) => (
                <div
                  key={song.id}
                  className="song-item"
                  onClick={() => handlePlaylistItemClick(song)}>
                  <img src={song.songAvatar} alt={song.songName} />

                  <div>
                    <p className="songName">{song.songName}</p>
                    <p className="songArtist">{song.songArtist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="playlistBtn" onClick={togglePlaylist}>
          Playlist
        </div>
      </div>
    </>
  );
}

export default App;
