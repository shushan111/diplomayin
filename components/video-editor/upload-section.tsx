"use client"

import { useCallback, useState } from "react"
import { Upload, FileVideo, X, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useVideoStore } from "@/lib/video-store"
import { useAIProcessing } from "@/hooks/use-ai-processing"

export function UploadSection() {
  const [isDragging, setIsDragging] = useState(false)
  const {
    videoFile,
    videoUrl,
    isProcessing,
    processingStep,
    processingProgress,
    setVideoFile,
    setVideoUrl,
    setVideoDuration,
    reset,
  } = useVideoStore()
  const { processVideo } = useAIProcessing()

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files[0]
      if (file && file.type.startsWith("video/")) {
        handleVideoFile(file)
      }
    },
    []
  )

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleVideoFile(file)
    }
  }, [])

  const handleVideoFile = (file: File) => {
    setVideoFile(file)
    const url = URL.createObjectURL(file)
    setVideoUrl(url)

    // Get video duration
    const video = document.createElement("video")
    video.src = url
    video.onloadedmetadata = () => {
      setVideoDuration(video.duration)
    }
  }

  const handleRemoveVideo = () => {
    if (videoUrl) {
      URL.revokeObjectURL(videoUrl)
    }
    reset()
  }

  const handleProcessVideo = async () => {
    await processVideo()
  }

  if (isProcessing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
            <Sparkles className="w-12 h-12 text-primary" />
          </div>
          <div className="absolute inset-0 w-24 h-24 rounded-full border-4 border-primary/30 border-t-primary animate-spin" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-foreground">{processingStep}</h3>
          <p className="text-muted-foreground">AI is analyzing your video</p>
        </div>
        <div className="w-full max-w-md space-y-2">
          <Progress value={processingProgress} className="h-2" />
          <p className="text-center text-sm text-muted-foreground">{processingProgress}% complete</p>
        </div>
      </div>
    )
  }

  if (videoFile && videoUrl) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
        <Card className="relative w-full max-w-2xl overflow-hidden bg-secondary/50 border-border">
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 bg-background/80 hover:bg-background"
            onClick={handleRemoveVideo}
          >
            <X className="w-4 h-4" />
          </Button>
          <video
            src={videoUrl}
            className="w-full aspect-video object-contain bg-black"
            controls
          />
        </Card>

        <div className="text-center space-y-2">
          <h3 className="text-xl font-semibold text-foreground flex items-center gap-2 justify-center">
            <FileVideo className="w-5 h-5 text-primary" />
            {videoFile.name}
          </h3>
          <p className="text-muted-foreground">
            {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
          </p>
        </div>

        <Button
          size="lg"
          className="gap-2 px-8"
          onClick={handleProcessVideo}
        >
          <Sparkles className="w-5 h-5" />
          Process with AI
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6 p-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-foreground">Upload Your Video</h2>
        <p className="text-muted-foreground max-w-md">
          Drag and drop your video file or click to browse. We support MP4, WebM, MOV, and more.
        </p>
      </div>

      <Card
        className={`
          relative w-full max-w-2xl aspect-video flex flex-col items-center justify-center gap-4 
          border-2 border-dashed cursor-pointer transition-all duration-300
          ${isDragging 
            ? "border-primary bg-primary/10 scale-[1.02]" 
            : "border-border hover:border-primary/50 hover:bg-secondary/50"
          }
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById("video-input")?.click()}
      >
        <input
          id="video-input"
          type="file"
          accept="video/*"
          className="hidden"
          onChange={handleFileInput}
        />
        
        <div className={`
          w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center
          transition-transform duration-300
          ${isDragging ? "scale-110" : ""}
        `}>
          <Upload className={`w-10 h-10 text-primary transition-transform duration-300 ${isDragging ? "-translate-y-1" : ""}`} />
        </div>
        
        <div className="text-center">
          <p className="text-lg font-medium text-foreground">
            {isDragging ? "Drop your video here" : "Drop video here or click to upload"}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            MP4, WebM, MOV up to 500MB
          </p>
        </div>
      </Card>

      <div className="flex items-center gap-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          Auto-trim silence
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          Generate subtitles
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          Detect highlights
        </div>
      </div>
    </div>
  )
}
