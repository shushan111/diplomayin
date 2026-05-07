"use client"

import { useState } from "react"
import { Download, Settings, FileVideo, Check, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useVideoStore } from "@/lib/video-store"

const RESOLUTIONS = [
  { value: "720p", label: "720p HD", description: "1280 × 720" },
  { value: "1080p", label: "1080p Full HD", description: "1920 × 1080" },
  { value: "4k", label: "4K Ultra HD", description: "3840 × 2160" },
]

const FORMATS = [
  { value: "mp4", label: "MP4", description: "Most compatible" },
  { value: "webm", label: "WebM", description: "Web optimized" },
  { value: "mov", label: "MOV", description: "Apple devices" },
]

const QUALITIES = [
  { value: "low", label: "Low", description: "Smaller file, faster" },
  { value: "medium", label: "Medium", description: "Balanced" },
  { value: "high", label: "High", description: "Best quality" },
]

export function ExportSection() {
  const {
    videoFile,
    exportSettings,
    isExporting,
    exportProgress,
    trimStart,
    trimEnd,
    subtitles,
    setExportSettings,
    setExporting,
  } = useVideoStore()

  const [exportComplete, setExportComplete] = useState(false)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const handleExport = async () => {
    setExportComplete(false)
    setExporting(true, 0)

    // Simulate export process
    for (let i = 0; i <= 100; i += 2) {
      await new Promise((resolve) => setTimeout(resolve, 100))
      setExporting(true, i)
    }

    setExporting(false, 100)
    setExportComplete(true)
  }

  const estimatedSize = () => {
    const baseMb = 50
    const qualityMultiplier = {
      low: 0.5,
      medium: 1,
      high: 2,
    }
    const resolutionMultiplier = {
      "720p": 0.5,
      "1080p": 1,
      "4k": 4,
    }
    const duration = trimEnd - trimStart
    const durationMinutes = duration / 60

    return (
      baseMb *
      qualityMultiplier[exportSettings.quality] *
      resolutionMultiplier[exportSettings.resolution] *
      durationMinutes
    ).toFixed(1)
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Export Summary */}
      <Card className="p-6 bg-card border-border">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileVideo className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground">Export Video</h2>
            <p className="text-sm text-muted-foreground">
              Configure your export settings and download
            </p>
          </div>
        </div>

        {/* Video Info */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-secondary/30 rounded-lg mb-6">
          <div>
            <p className="text-xs text-muted-foreground">Source File</p>
            <p className="text-sm font-medium text-foreground truncate">
              {videoFile?.name || "No file"}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="text-sm font-medium text-foreground">
              {formatTime(trimEnd - trimStart)}
            </p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Subtitles</p>
            <p className="text-sm font-medium text-foreground">{subtitles.length} segments</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Estimated Size</p>
            <p className="text-sm font-medium text-foreground">{estimatedSize()} MB</p>
          </div>
        </div>

        {/* Export Settings */}
        <div className="space-y-6">
          {/* Resolution */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground flex items-center gap-2">
              <Settings className="w-4 h-4 text-primary" />
              Resolution
            </Label>
            <RadioGroup
              value={exportSettings.resolution}
              onValueChange={(value: "720p" | "1080p" | "4k") =>
                setExportSettings({ resolution: value })
              }
              className="grid grid-cols-3 gap-3"
            >
              {RESOLUTIONS.map((res) => (
                <Label
                  key={res.value}
                  className={`
                    flex flex-col p-4 rounded-lg border cursor-pointer transition-all
                    ${exportSettings.resolution === res.value
                      ? "bg-primary/10 border-primary"
                      : "bg-secondary/30 border-border hover:border-primary/50"
                    }
                  `}
                >
                  <RadioGroupItem value={res.value} className="sr-only" />
                  <span className="font-medium text-foreground">{res.label}</span>
                  <span className="text-xs text-muted-foreground">{res.description}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          {/* Format */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground">Format</Label>
            <RadioGroup
              value={exportSettings.format}
              onValueChange={(value: "mp4" | "webm" | "mov") =>
                setExportSettings({ format: value })
              }
              className="grid grid-cols-3 gap-3"
            >
              {FORMATS.map((format) => (
                <Label
                  key={format.value}
                  className={`
                    flex flex-col p-4 rounded-lg border cursor-pointer transition-all
                    ${exportSettings.format === format.value
                      ? "bg-primary/10 border-primary"
                      : "bg-secondary/30 border-border hover:border-primary/50"
                    }
                  `}
                >
                  <RadioGroupItem value={format.value} className="sr-only" />
                  <span className="font-medium text-foreground uppercase">{format.label}</span>
                  <span className="text-xs text-muted-foreground">{format.description}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          {/* Quality */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground">Quality</Label>
            <RadioGroup
              value={exportSettings.quality}
              onValueChange={(value: "low" | "medium" | "high") =>
                setExportSettings({ quality: value })
              }
              className="grid grid-cols-3 gap-3"
            >
              {QUALITIES.map((quality) => (
                <Label
                  key={quality.value}
                  className={`
                    flex flex-col p-4 rounded-lg border cursor-pointer transition-all
                    ${exportSettings.quality === quality.value
                      ? "bg-primary/10 border-primary"
                      : "bg-secondary/30 border-border hover:border-primary/50"
                    }
                  `}
                >
                  <RadioGroupItem value={quality.value} className="sr-only" />
                  <span className="font-medium text-foreground capitalize">{quality.label}</span>
                  <span className="text-xs text-muted-foreground">{quality.description}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>
        </div>
      </Card>

      {/* Export Button & Progress */}
      <Card className="p-6 bg-card border-border">
        {isExporting ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-primary animate-spin" />
              <span className="font-medium text-foreground">Exporting video...</span>
              <Badge variant="outline" className="ml-auto">
                {exportProgress}%
              </Badge>
            </div>
            <Progress value={exportProgress} className="h-2" />
            <p className="text-sm text-muted-foreground text-center">
              Please wait while we process your video
            </p>
          </div>
        ) : exportComplete ? (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Export Complete!</h3>
              <p className="text-sm text-muted-foreground">
                Your video is ready to download
              </p>
            </div>
            <Button size="lg" className="gap-2">
              <Download className="w-5 h-5" />
              Download Video
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4">
            <Button
              size="lg"
              className="gap-2 px-8"
              onClick={handleExport}
              disabled={!videoFile}
            >
              <Download className="w-5 h-5" />
              Export Video
            </Button>
            <p className="text-sm text-muted-foreground">
              {videoFile
                ? `Export as ${exportSettings.resolution} ${exportSettings.format.toUpperCase()}`
                : "Upload a video first to export"
              }
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}
