import { useState, useRef } from 'react';
import './BirthdayFinale.css';

export default function BirthdayFinale() {
  const [showVideo, setShowVideo] = useState(false);
  const audioRef = useRef(null);
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className={`bf-wrapper ${showVideo ? 'bgcolor' : ''}`}>
      <audio ref={audioRef}>
        Your browser does not support the audio element.
      </audio>

      <main className="bf-main">
        {!showVideo ? (
          <>
            {/* CSS-Feuerwerk im Hintergrund */}
            <div className="firework-container">
              <div className="firework" />
              <div className="firework" />
              <div className="firework" />
              <div className="firework" />
            </div>

            <div className="bf-content">
              <div className="bf-phase">Phase 6 of 6</div>
              <h1 className="bf-title">Happy Birthday!</h1>
              <p className="bf-subtitle">The wait is over.</p>

              <button
                className="bf-play-btn"
                onClick={() => setShowVideo(true)}
              >
                Play Video
              </button>
            </div>
          </>
        ) : (
          <div className="bf-video-view">
            <video
              src={`${baseUrl}video/8M9C99S_27.mp4`}
              controls
              autoPlay
              muted
              preload="none"
              className="bf-video"
            />

            <div className="txtaudio">
              <h2>Music by Fluffy Spruce and LatentSpace</h2>
              <p>
                <a href={`${baseUrl}audio/8M9C99S_27.mp3`} download="8M9C99S_27.mp3">
                  Download YOUR Audio!
                </a>
              </p>
            </div>

            <button
              className="bf-back-btn"
              onClick={() => setShowVideo(false)}
            >
              Zurück zum Feuerwerk
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
