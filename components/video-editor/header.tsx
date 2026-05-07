"use client"

import { Video, Upload, Clapperboard, Captions, Download, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useVideoStore, type EditorTab } from "@/lib/video-store"

const tabs: { id: EditorTab; label: string; icon: React.ReactNode }[] = [
  { id: "upload", label: "Upload", icon: <Upload className="w-4 h-4" /> },
  { id: "editor", label: "Editor", icon: <Clapperboard className="w-4 h-4" /> },
  { id: "subtitles", label: "Subtitles", icon: <Captions className="w-4 h-4" /> },
  { id: "export", label: "Export", icon: <Download className="w-4 h-4" /> },
]

export function Header() {
  const { activeTab, setActiveTab, videoFile } = useVideoStore()

  const isTabDisabled = (tab: EditorTab) => {
    if (tab === "upload") return false
    return !videoFile
  }

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <Video className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">ClipAI</h1>
            <p className="text-xs text-muted-foreground">AI-Powered Video Editor</p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-secondary/50 p-1 rounded-lg">
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "ghost"}
              size="sm"
              className={`gap-2 ${
                activeTab === tab.id
                  ? ""
                  : "text-muted-foreground hover:text-foreground"
              }`}
              disabled={isTabDisabled(tab.id)}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </Button>
          ))}
        </nav>

        {/* AI Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">AI Powered</span>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden flex items-center gap-1 px-4 pb-3 overflow-x-auto">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? "default" : "ghost"}
            size="sm"
            className={`gap-2 flex-shrink-0 ${
              activeTab === tab.id
                ? ""
                : "text-muted-foreground hover:text-foreground"
            }`}
            disabled={isTabDisabled(tab.id)}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.icon}
            {tab.label}
          </Button>
        ))}
      </div>
    </header>
  )
}
