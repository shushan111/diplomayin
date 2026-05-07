"use client"

import { useCallback } from "react"
import { useVideoStore, type Subtitle, type Highlight, type AISuggestion } from "@/lib/video-store"

// Mock AI processing functions
const generateMockSubtitles = (duration: number): Subtitle[] => {
  const phrases = [
    "Welcome to this amazing video",
    "Today we're going to explore something incredible",
    "Let me show you how this works",
    "This is a key moment to remember",
    "Pay attention to this important detail",
    "Here's where things get interesting",
    "Let's move on to the next topic",
    "This is the highlight of our content",
    "Thank you for watching",
    "Don't forget to subscribe",
  ]

  const subtitles: Subtitle[] = []
  const segmentDuration = duration / phrases.length

  phrases.forEach((text, index) => {
    if (index * segmentDuration < duration) {
      subtitles.push({
        id: `sub-${index}`,
        startTime: index * segmentDuration,
        endTime: Math.min((index + 1) * segmentDuration - 0.5, duration),
        text,
      })
    }
  })

  return subtitles
}

const generateMockHighlights = (duration: number): Highlight[] => {
  const highlights: Highlight[] = [
    {
      id: "h1",
      startTime: duration * 0.1,
      endTime: duration * 0.2,
      label: "Engaging Introduction",
      confidence: 0.92,
    },
    {
      id: "h2",
      startTime: duration * 0.35,
      endTime: duration * 0.45,
      label: "Key Point",
      confidence: 0.88,
    },
    {
      id: "h3",
      startTime: duration * 0.6,
      endTime: duration * 0.75,
      label: "Best Moment",
      confidence: 0.95,
    },
    {
      id: "h4",
      startTime: duration * 0.85,
      endTime: duration * 0.95,
      label: "Strong Conclusion",
      confidence: 0.85,
    },
  ]

  return highlights.filter((h) => h.endTime <= duration)
}

const generateMockSuggestions = (duration: number): AISuggestion[] => {
  return [
    {
      id: "sug-1",
      type: "trim",
      description: "Remove silence at the beginning",
      action: `Trim 0:00 - 0:${Math.floor(duration * 0.05).toString().padStart(2, "0")}`,
      applied: false,
    },
    {
      id: "sug-2",
      type: "trim",
      description: "Remove long pause in the middle",
      action: `Trim ${formatTime(duration * 0.4)} - ${formatTime(duration * 0.42)}`,
      applied: false,
    },
    {
      id: "sug-3",
      type: "highlight",
      description: "Create clip from best moment",
      action: `Export ${formatTime(duration * 0.6)} - ${formatTime(duration * 0.75)}`,
      applied: false,
    },
    {
      id: "sug-4",
      type: "subtitle",
      description: "Auto-generated captions ready",
      action: "Apply 10 subtitle segments",
      applied: false,
    },
    {
      id: "sug-5",
      type: "trim",
      description: "Optimize video length",
      action: "Suggested duration: " + formatTime(duration * 0.85),
      applied: false,
    },
  ]
}

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, "0")}`
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export function useAIProcessing() {
  const {
    videoDuration,
    setProcessing,
    setSubtitles,
    setHighlights,
    setAISuggestions,
    setActiveTab,
  } = useVideoStore()

  const processVideo = useCallback(async () => {
    if (videoDuration === 0) return

    // Step 1: Analyzing video
    setProcessing(true, "Analyzing video content...", 0)
    await delay(800)
    setProcessing(true, "Analyzing video content...", 20)
    await delay(600)

    // Step 2: Detecting speech
    setProcessing(true, "Detecting speech patterns...", 35)
    await delay(700)
    setProcessing(true, "Detecting speech patterns...", 50)
    await delay(500)

    // Step 3: Generating subtitles
    setProcessing(true, "Generating subtitles...", 60)
    await delay(600)
    const subtitles = generateMockSubtitles(videoDuration)
    setSubtitles(subtitles)
    setProcessing(true, "Generating subtitles...", 70)
    await delay(400)

    // Step 4: Finding highlights
    setProcessing(true, "Identifying highlights...", 80)
    await delay(600)
    const highlights = generateMockHighlights(videoDuration)
    setHighlights(highlights)
    setProcessing(true, "Identifying highlights...", 90)
    await delay(400)

    // Step 5: Generating suggestions
    setProcessing(true, "Creating AI suggestions...", 95)
    await delay(400)
    const suggestions = generateMockSuggestions(videoDuration)
    setAISuggestions(suggestions)

    // Complete
    setProcessing(true, "Processing complete!", 100)
    await delay(500)
    setProcessing(false)
    setActiveTab("editor")
  }, [videoDuration, setProcessing, setSubtitles, setHighlights, setAISuggestions, setActiveTab])

  return { processVideo }
}
