"use client"

import { VideoPlayer } from "./video-player"
import { Timeline } from "./timeline"
import { AISuggestions } from "./ai-suggestions"

export function EditorSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 p-6">
      {/* Main Editor Area */}
      <div className="lg:col-span-3 space-y-6">
        <VideoPlayer />
        <Timeline />
      </div>

      {/* AI Suggestions Sidebar */}
      <div className="lg:col-span-1">
        <AISuggestions />
      </div>
    </div>
  )
}
