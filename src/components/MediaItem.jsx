import { useEffect, useRef, useState } from 'react'
import { PauseIcon, PlayIcon } from './icons'

function VideoItem({ item }) {
  const videoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const playing = inView && !userPaused

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (playing) video.play().catch(() => {})
    else video.pause()
  }, [playing])

  return (
    <div className="feed__item">
      <video
        ref={videoRef}
        className="feed__media"
        src={item.src}
        poster={item.poster}
        loop
        muted
        playsInline
      />
      <button
        type="button"
        className="feed__control"
        onClick={() => setUserPaused((paused) => !paused)}
        aria-label={playing ? 'Pause video' : 'Play video'}
        aria-pressed={!playing}
      >
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  )
}

function MediaItem({ item }) {
  if (item.type === 'video') {
    return <VideoItem item={item} />
  }

  if (item.type === 'gif') {
    return (
      <div className="feed__item">
        <img className="feed__media" src={item.src} alt={item.alt || ''} />
      </div>
    )
  }

  return <div className="feed__item feed__item--placeholder" aria-hidden="true" />
}

export default MediaItem
