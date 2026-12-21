'use client'

import { useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

export default function GitexInsightsVideo({
  src,
  poster,
  title,
}: {
  src: string
  poster: string
  title: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [keyboardFocused, setKeyboardFocused] = useState(false)
  const [touchControls, setTouchControls] = useState(false)
  const showControls = !playing || hovered || keyboardFocused || touchControls

  async function togglePlayback() {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      try {
        await video.play()
      } catch {
        setPlaying(false)
      }
    } else {
      video.pause()
    }
  }

  return (
    <div
      className="gia-video"
      data-controls-visible={showControls}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'touch') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setKeyboardFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setKeyboardFocused(false)}
    >
      <video
        ref={videoRef}
        controls={showControls}
        preload="none"
        playsInline
        poster={poster}
        aria-label={title}
        title={title}
        onPointerDown={(event) => {
          if (event.pointerType === 'touch' && playing && !showControls) setTouchControls(true)
        }}
        onPlay={() => {
          setTouchControls(false)
          setPlaying(true)
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button
        type="button"
        className="gia-video-toggle"
        aria-label={playing ? 'Pause video' : 'Play video'}
        onClick={togglePlayback}
      >
        {playing ? <Pause aria-hidden="true" fill="currentColor" /> : <Play aria-hidden="true" fill="currentColor" />}
      </button>
    </div>
  )
}
