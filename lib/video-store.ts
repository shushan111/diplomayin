import { create } from "zustand"

export interface Subtitle {
  id: string
  startTime: number
  endTime: number
  text: string
}

export interface Highlight {
  id: string
  startTime: number
  endTime: number
  label: string
  confidence: number
}

export interface AISuggestion {
  id: string
  type: "trim" | "highlight" | "subtitle"
  description: string
  action: string
  applied: boolean
}

export interface SubtitleStyle {
  fontFamily: string
  fontSize: number
  color: string
  backgroundColor: string
  position: "bottom" | "top" | "middle"
}

export interface ExportSettings {
  resolution: "720p" | "1080p" | "4k"
  format: "mp4" | "webm" | "mov"
  quality: "low" | "medium" | "high"
}

export type EditorTab = "upload" | "editor" | "subtitles" | "export"

interface VideoState {
  // Video
  videoFile: File | null
  videoUrl: string | null
  videoDuration: number
  currentTime: number

  // Processing
  isProcessing: boolean
  processingStep: string
  processingProgress: number

  // Timeline
  trimStart: number
  trimEnd: number

  // Subtitles
  subtitles: Subtitle[]
  subtitleStyle: SubtitleStyle

  // Highlights
  highlights: Highlight[]

  // AI Suggestions
  aiSuggestions: AISuggestion[]

  // Export
  exportSettings: ExportSettings
  isExporting: boolean
  exportProgress: number

  // Navigation
  activeTab: EditorTab

  // Actions
  setVideoFile: (file: File | null) => void
  setVideoUrl: (url: string | null) => void
  setVideoDuration: (duration: number) => void
  setCurrentTime: (time: number) => void
  setProcessing: (isProcessing: boolean, step?: string, progress?: number) => void
  setTrimRange: (start: number, end: number) => void
  setSubtitles: (subtitles: Subtitle[]) => void
  updateSubtitle: (id: string, updates: Partial<Subtitle>) => void
  deleteSubtitle: (id: string) => void
  setSubtitleStyle: (style: Partial<SubtitleStyle>) => void
  setHighlights: (highlights: Highlight[]) => void
  setAISuggestions: (suggestions: AISuggestion[]) => void
  applySuggestion: (id: string) => void
  setExportSettings: (settings: Partial<ExportSettings>) => void
  setExporting: (isExporting: boolean, progress?: number) => void
  setActiveTab: (tab: EditorTab) => void
  reset: () => void
}

const initialState = {
  videoFile: null,
  videoUrl: null,
  videoDuration: 0,
  currentTime: 0,
  isProcessing: false,
  processingStep: "",
  processingProgress: 0,
  trimStart: 0,
  trimEnd: 0,
  subtitles: [],
  subtitleStyle: {
    fontFamily: "Inter",
    fontSize: 24,
    color: "#ffffff",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    position: "bottom" as const,
  },
  highlights: [],
  aiSuggestions: [],
  exportSettings: {
    resolution: "1080p" as const,
    format: "mp4" as const,
    quality: "high" as const,
  },
  isExporting: false,
  exportProgress: 0,
  activeTab: "upload" as EditorTab,
}

export const useVideoStore = create<VideoState>((set) => ({
  ...initialState,

  setVideoFile: (file) => set({ videoFile: file }),
  setVideoUrl: (url) => set({ videoUrl: url }),
  setVideoDuration: (duration) => set({ videoDuration: duration, trimEnd: duration }),
  setCurrentTime: (time) => set({ currentTime: time }),

  setProcessing: (isProcessing, step = "", progress = 0) =>
    set({ isProcessing, processingStep: step, processingProgress: progress }),

  setTrimRange: (start, end) => set({ trimStart: start, trimEnd: end }),

  setSubtitles: (subtitles) => set({ subtitles }),

  updateSubtitle: (id, updates) =>
    set((state) => ({
      subtitles: state.subtitles.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    })),

  deleteSubtitle: (id) =>
    set((state) => ({
      subtitles: state.subtitles.filter((s) => s.id !== id),
    })),

  setSubtitleStyle: (style) =>
    set((state) => ({
      subtitleStyle: { ...state.subtitleStyle, ...style },
    })),

  setHighlights: (highlights) => set({ highlights }),

  setAISuggestions: (suggestions) => set({ aiSuggestions: suggestions }),

  applySuggestion: (id) =>
    set((state) => ({
      aiSuggestions: state.aiSuggestions.map((s) =>
        s.id === id ? { ...s, applied: true } : s
      ),
    })),

  setExportSettings: (settings) =>
    set((state) => ({
      exportSettings: { ...state.exportSettings, ...settings },
    })),

  setExporting: (isExporting, progress = 0) =>
    set({ isExporting, exportProgress: progress }),

  setActiveTab: (tab) => set({ activeTab: tab }),

  reset: () => set(initialState),
}))
