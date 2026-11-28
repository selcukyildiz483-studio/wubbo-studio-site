"use client"

import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Reveal } from "./reveal"

/** The 50-second launch film right under the hero: autoplays muted while on screen, "Turn on sound" restarts it with audio. */
export function PromoFilm() {
  const ref = useRef<HTMLVideoElement>(null)
  const userPaused = useRef(false)
  const [muted, setMuted] = useState(true)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !userPaused.current) v.play().catch(() => {})
        else if (!e.isIntersecting) v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const soundOn = () => {
    const v = ref.current
    if (!v) return
    if (muted) {
      v.currentTime = 0
      v.muted = false
      setMuted(false)
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      v.muted = true
      setMuted(true)
    }
  }

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) {
      userPaused.current = false
      v.play().catch(() => {})
    } else {
      userPaused.current = true
      v.pause()
    }
  }

  return (
    <section id="film" aria-label="Wubbo Studio launch film" className="relative px-4 pb-6 pt-2 sm:px-6">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-8 mx-auto h-[70%] max-w-5xl rounded-full bg-crab/20 blur-[140px]" />
      <Reveal y={50} className="relative mx-auto max-w-[1200px]">
        <div className="group relative aspect-video overflow-hidden rounded-[18px] border border-white/10 bg-black shadow-[0_0_0_1px_rgb(255_255_255/0.04),0_40px_120px_-30px_rgb(255_75_62/0.35),0_60px_120px_-40px_rgb(0_0_0/0.95)] sm:rounded-[28px]">
          <video
            ref={ref}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            poster="/media/promo.jpg"
            className="size-full object-cover"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime / (e.currentTarget.duration || 50))}
          >
            <source src="/media/promo.mp4" type="video/mp4" />
          </video>

          <button
            type="button"
            onClick={soundOn}
            className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur transition-colors hover:bg-black/75 sm:right-5 sm:top-5 sm:text-sm"
            aria-label={muted ? "Turn on sound and restart the film" : "Mute the film"}
          >
            {muted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
            {muted ? "Turn on sound" : "Sound on"}
            {muted && <RotateCcw className="size-3.5 opacity-70" />}
          </button>

          <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/70 to-transparent px-3 pb-3 pt-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 sm:px-5 sm:pb-4">
            <button
              type="button"
              onClick={toggle}
              className="grid size-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur hover:bg-white/25"
              aria-label={playing ? "Pause the film" : "Play the film"}
            >
              {playing ? <Pause className="size-4 fill-current" /> : <Play className="size-4 translate-x-px fill-current" />}
            </button>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-gradient-to-r from-crab to-sun" style={{ width: `${progress * 100}%` }} />
            </div>
            <span className="text-xs tabular-nums text-white/80">0:50</span>
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Every shot, character and render in this film came out of the pipeline.
        </p>
      </Reveal>
    </section>
  )
}
