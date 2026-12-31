
import { useRef, useState } from "react";

import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Maximize,
} from "lucide-react";

import "./VideoSection.css";

function VideoSection() {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Play / Pause
  const toggleVideo = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch (error) {
        console.error("Unable to play video:", error);
      }
    } else {
      video.pause();
    }
  };

  // Rewind / Forward
  const seekVideo = (seconds) => {
    const video = videoRef.current;

    if (!video) return;

    video.currentTime = Math.max(
      0,
      Math.min(video.duration || 0, video.currentTime + seconds)
    );
  };

  // Progress Bar
  const handleProgress = (event) => {
    const video = videoRef.current;

    if (!video || !video.duration) return;

    const newTime = Number(event.target.value);

    video.currentTime = newTime;
    setCurrentTime(newTime);
  };

  // Format Video Time
  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  // Full Screen
  const toggleFullscreen = async () => {
    const video = videoRef.current;
    const wrapper = video?.parentElement;

    if (!video || !wrapper) return;

    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (wrapper.requestFullscreen) {
        await wrapper.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  return (
    <section className="elios-video-section">
      <div className="elios-video-container">

        {/* VIDEO HEADING */}
        <div className="elios-video-heading">
          <span className="elios-video-label">
            DISCOVER ELIOS GROUP
          </span>

          <h2>
            One Trusted Group.
            <span> Multiple Solutions.</span>
          </h2>

          <p>
            Discover how ELIOS Group brings technology, energy, trade and
            housing together to create lasting value.
          </p>
        </div>

        {/* VIDEO WRAPPER */}
        <div
          className={`elios-video-wrapper ${
            isPlaying ? "is-playing" : "is-paused"
          }`}
        >

          {/* VIDEO */}
          <video
            ref={videoRef}
            className="elios-promo-video"
            playsInline
            preload="metadata"

            onPlay={() => setIsPlaying(true)}

            onPause={() => setIsPlaying(false)}

            onLoadedMetadata={(event) =>
              setDuration(event.currentTarget.duration)
            }

            onTimeUpdate={(event) =>
              setCurrentTime(event.currentTarget.currentTime)
            }

            onEnded={() => setIsPlaying(false)}
          >
            <source
              src="/videos/elios-group-full.mp4"
              type="video/mp4"
            />

            Your browser does not support HTML5 video.
          </video>

          {/* CENTER PLAY / PAUSE BUTTON */}
          <button
            type="button"
            className="elios-video-toggle"
            onClick={toggleVideo}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? (
              <Pause size={34} />
            ) : (
              <Play size={34} />
            )}
          </button>

          {/* VIDEO CONTROLS */}
          <div className="elios-video-controls">

            <div className="elios-video-control-buttons">

              {/* REWIND 10 SECONDS */}
              <button
                type="button"
                onClick={() => seekVideo(-10)}
                aria-label="Rewind 10 seconds"
                title="Rewind 10 seconds"
              >
                <RotateCcw size={21} />
                <span>10</span>
              </button>

              {/* PLAY / PAUSE */}
              <button
                type="button"
                onClick={toggleVideo}
                aria-label={isPlaying ? "Pause" : "Play"}
                title={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause size={21} />
                ) : (
                  <Play size={21} />
                )}
              </button>

              {/* FORWARD 10 SECONDS */}
              <button
                type="button"
                onClick={() => seekVideo(10)}
                aria-label="Forward 10 seconds"
                title="Forward 10 seconds"
              >
                <RotateCw size={21} />
                <span>10</span>
              </button>

              {/* FULL SCREEN */}
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label="View fullscreen"
                title="View fullscreen"
              >
                <Maximize size={21} />
              </button>

              {/* VIDEO TIMESTAMP */}
              <span className="elios-video-time">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>

            </div>

            {/* VIDEO PROGRESS BAR */}
            <input
              type="range"
              className="elios-video-progress"
              min="0"
              max={duration || 0}
              step="0.1"
              value={Math.min(currentTime, duration || 0)}
              onChange={handleProgress}
              aria-label="Video progress"
              style={{
                "--video-progress":
                  duration > 0
                    ? `${(currentTime / duration) * 100}%`
                    : "0%",
              }}
            />

          </div>
        </div>

      </div>
    </section>
  );
}

export default VideoSection;
