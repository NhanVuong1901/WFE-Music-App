import { useEffect, useRef, useState } from "react";

const useAudioPlayer = (songs) => {
  const [musicIndex, setMusicIndex] = useState(0);

  const [currentSong, setCurrentSong] = useState(songs[0]);

  const [isPlaying, setIsPlaying] = useState(false);

  const [audioProgress, setAudioProgress] = useState(0);

  const [currentTime, setCurrentTime] = useState("00 : 00");

  const [duration, setDuration] = useState("00 : 00");

  const [isMuted, setIsMuted] = useState(false);

  const [volume, setVolume] = useState(1);

  const audioRef = useRef();

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.play();

    setIsPlaying(true);
  }, [currentSong]);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.volume = volume;
  }, [volume]);

  const playPause = () => {
    if (!audioRef.current) return;

    if (audioRef.current.paused) {
      audioRef.current.play();

      setIsPlaying(true);
    } else {
      audioRef.current.pause();

      setIsPlaying(false);
    }
  };

  const nextSong = () => {
    const nextIndex = musicIndex >= songs.length - 1 ? 0 : musicIndex + 1;

    setMusicIndex(nextIndex);

    setCurrentSong(songs[nextIndex]);
  };

  const prevSong = () => {
    const prevIndex = musicIndex === 0 ? songs.length - 1 : musicIndex - 1;

    setMusicIndex(prevIndex);

    setCurrentSong(songs[prevIndex]);
  };

  const selectSong = (song) => {
    const index = songs.findIndex((item) => item.id === song.id);

    setMusicIndex(index);

    setCurrentSong(song);
  };

  const updateProgress = () => {
    if (!audioRef.current || !audioRef.current.duration) return;

    const current = audioRef.current.currentTime;

    const total = audioRef.current.duration;

    const progress = (current / total) * 100;

    setAudioProgress(progress);

    const currentMin = Math.floor(current / 60);

    const currentSec = Math.floor(current % 60);

    const totalMin = Math.floor(total / 60);

    const totalSec = Math.floor(total % 60);

    setCurrentTime(
      `${currentMin < 10 ? `0${currentMin}` : currentMin} : ${
        currentSec < 10 ? `0${currentSec}` : currentSec
      }`
    );

    setDuration(
      `${totalMin < 10 ? `0${totalMin}` : totalMin} : ${
        totalSec < 10 ? `0${totalSec}` : totalSec
      }`
    );
  };

  const changeProgress = (e) => {
    const progress = e.target.value;

    setAudioProgress(progress);

    audioRef.current.currentTime = (progress * audioRef.current.duration) / 100;
  };

  const replaySong = () => {
    audioRef.current.currentTime = 0;

    audioRef.current.play();

    setIsPlaying(true);
  };

  const toggleMute = () => {
    const muteState = !isMuted;

    setIsMuted(muteState);

    audioRef.current.muted = muteState;
  };

  const changeVolume = (e) => {
    const value = Number(e.target.value);

    setVolume(value);

    audioRef.current.volume = value;

    if (value > 0) {
      setIsMuted(false);

      audioRef.current.muted = false;
    } else {
      setIsMuted(true);

      audioRef.current.muted = true;
    }
  };

  return {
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
  };
};

export default useAudioPlayer;
