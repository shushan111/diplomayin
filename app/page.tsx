"use client"

import { Header } from "@/components/video-editor/header"
import { UploadSection } from "@/components/video-editor/upload-section"
import { EditorSection } from "@/components/video-editor/editor-section"
import { SubtitleSection } from "@/components/video-editor/subtitle-section"
import { ExportSection } from "@/components/video-editor/export-section"
import { useVideoStore } from "@/lib/video-store"

export default function VideoEditorPage() {
  const { activeTab } = useVideoStore()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="min-h-[calc(100vh-80px)]">
        {activeTab === "upload" && <UploadSection />}
        {activeTab === "editor" && <EditorSection />}
        {activeTab === "subtitles" && <SubtitleSection />}
        {activeTab === "export" && <ExportSection />}
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-4 px-6 text-center text-sm text-muted-foreground">
        <p>ClipAI &mdash; AI-Powered Video Editing Made Simple</p>
      </footer>
    </div>
  )
}
