"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { Scissors, Star } from "lucide-react"
import { Card } from "@/components/ui/card"
import { useVideoStore } from "@/lib/video-store"

export function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState<"start" | "end" | null>(null)
  
  const {
    videoDuration,
    currentTime,
    trimStart,
    trimEnd,
    highlights,
    subtitles,
    setTrimRange,
    setCurrentTime,
  } = useVideoStore()

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const getPositionPercent = (time: number) => {
    return (time / videoDuration) * 100
  }

  const getTimeFromPosition = (clientX: number) => {
    if (!timelineRef.current) return 0
    const rect = timelineRef.current.getBoundingClientRect()
    const x = clientX - rect.left
    const percent = Math.max(0, Math.min(1, x / rect.width))
    return percent * videoDuration
  }

  const handleTimelineClick = (e: React.MouseEvent) => {
    if (isDragging) return
    const time = getTimeFromPosition(e.clientX)
    setCurrentTime(time)
  }

  const handleTrimDragStart = useCallback((type: "start" | "end") => {
    setIsDragging(type)
  }, [])

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return
      const time = getTimeFromPosition(e.clientX)
      
      if (isDragging === "start") {
        setTrimRange(Math.min(time, trimEnd - 1), trimEnd)
      } else {
        setTrimRange(trimStart, Math.max(time, trimStart + 1))
      }
    },
    [isDragging, trimStart, trimEnd, setTrimRange]
  )

  const handleMouseUp = useCallback(() => {
    setIsDragging(null)
  }, [])

  // Add global mouse listeners for dragging
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
      return () => {
        window.removeEventListener("mousemove", handleMouseMove)
        window.removeEventListener("mouseup", handleMouseUp)
      }
    }
  }, [handleMouseMove, handleMouseUp])

  return (
    <Card className="p-4 bg-card border-border">
      <div className="flex items-center gap-2 mb-4">
        <Scissors className="w-4 h-4 text-primary" />
        <h3 className="font-semibold text-foreground">Timeline</h3>
        <span className="text-sm text-muted-foreground ml-auto">
          Duration: {formatTime(videoDuration)}
        </span>
      </div>

      {/* Main Timeline */}
      <div
        ref={timelineRef}
        className="relative h-24 bg-secondary/50 rounded-lg cursor-pointer overflow-hidden"
        onClick={handleTimelineClick}
      >
        {/* Time markers */}
        <div className="absolute top-0 left-0 right-0 h-6 flex items-center px-2 border-b border-border">
          {Array.from({ length: 11 }).map((_, i) => (
            <div
              key={i}
              className="absolute text-xs text-muted-foreground"
              style={{ left: `${i * 10}%` }}
            >
              {formatTime((videoDuration * i) / 10)}
            </div>
          ))}
        </div>

        {/* Trim Selection Area */}
        <div
          className="absolute top-6 bottom-0 bg-primary/20 border-x-2 border-primary"
          style={{
            left: `${getPositionPercent(trimStart)}%`,
            width: `${getPositionPercent(trimEnd - trimStart)}%`,
          }}
        >
          {/* Start Handle */}
          <div
            className="absolute left-0 top-0 bottom-0 w-3 bg-primary cursor-ew-resize flex items-center justify-center -translate-x-full rounded-l"
            onMouseDown={(e) => {
              e.stopPropagation()
              handleTrimDragStart("start")
            }}
          >
            <div className="w-0.5 h-4 bg-primary-foreground rounded-full" />
          </div>

          {/* End Handle */}
          <div
            className="absolute right-0 top-0 bottom-0 w-3 bg-primary cursor-ew-resize flex items-center justify-center translate-x-full rounded-r"
            onMouseDown={(e) => {
              e.stopPropagation()
              handleTrimDragStart("end")
            }}
          >
            <div className="w-0.5 h-4 bg-primary-foreground rounded-full" />
          </div>
        </div>

        {/* Highlights */}
        {highlights.map((highlight) => (
          <div
            key={highlight.id}
            className="absolute top-8 h-4 bg-chart-4/60 rounded flex items-center justify-center"
            style={{
              left: `${getPositionPercent(highlight.startTime)}%`,
              width: `${getPositionPercent(highlight.endTime - highlight.startTime)}%`,
            }}
            title={highlight.label}
          >
            <Star className="w-3 h-3 text-chart-4" />
          </div>
        ))}

        {/* Subtitle Markers */}
        <div className="absolute bottom-0 left-0 right-0 h-4 flex">
          {subtitles.map((subtitle) => (
            <div
              key={subtitle.id}
              className="absolute h-full bg-chart-2/40 border-l border-chart-2/60"
              style={{
                left: `${getPositionPercent(subtitle.startTime)}%`,
                width: `${getPositionPercent(subtitle.endTime - subtitle.startTime)}%`,
              }}
              title={subtitle.text}
            />
          ))}
        </div>

        {/* Current Time Indicator */}
        <div
          className="absolute top-6 bottom-0 w-0.5 bg-destructive z-10"
          style={{ left: `${getPositionPercent(currentTime)}%` }}
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-destructive rotate-45" />
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-6 mt-3 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-primary/40 border border-primary rounded" />
          <span>Trim Selection</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-chart-4/60 rounded" />
          <span>Highlights</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 bg-chart-2/40 rounded" />
          <span>Subtitles</span>
        </div>
        <div className="flex items-center gap-1.5 ml-auto">
          <span>Trim: {formatTime(trimStart)} - {formatTime(trimEnd)}</span>
        </div>
      </div>
    </Card>
  )
}
