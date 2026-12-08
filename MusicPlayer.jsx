
import { useRef, useState } from "react";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
      } catch (error) {
        console.log("Music could not play:", error);
      }
    }
  };

  return (
    <div className="music-player">
      <audio
        ref={audioRef}
       src={`${import.meta.env.BASE_URL}music/birthday.mp3`}
        loop
        onEnded={() => setPlaying(false)}
      />

      <div className="music-info">
        <span className="music-icon">🎵</span>
        <div>
          <h3>Birthday Music</h3>
          <p>Special Celebration Song</p>
        </div>
      </div>

      <button onClick={toggleMusic} className="music-button">
        {playing ? "⏸ Pause" : "▶ Play"}
      </button>
    </div>
  );
}

export default MusicPlayer;
