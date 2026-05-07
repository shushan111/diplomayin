"use client"

import { useState } from "react"
import { Captions, Trash2, Plus, Type, Palette, Move } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { VideoPlayer } from "./video-player"
import { useVideoStore, type Subtitle } from "@/lib/video-store"

const FONTS = [
  { value: "Inter", label: "Inter" },
  { value: "Arial", label: "Arial" },
  { value: "Roboto", label: "Roboto" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Open Sans", label: "Open Sans" },
]

const COLORS = [
  { value: "#ffffff", label: "White" },
  { value: "#ffff00", label: "Yellow" },
  { value: "#00ff00", label: "Green" },
  { value: "#00ffff", label: "Cyan" },
  { value: "#ff6b6b", label: "Coral" },
]

const BACKGROUNDS = [
  { value: "rgba(0, 0, 0, 0.7)", label: "Dark" },
  { value: "rgba(0, 0, 0, 0.5)", label: "Semi-Dark" },
  { value: "rgba(0, 0, 0, 0.3)", label: "Light" },
  { value: "transparent", label: "None" },
]

const POSITIONS = [
  { value: "bottom", label: "Bottom" },
  { value: "middle", label: "Middle" },
  { value: "top", label: "Top" },
]

export function SubtitleSection() {
  const {
    subtitles,
    subtitleStyle,
    videoDuration,
    updateSubtitle,
    deleteSubtitle,
    setSubtitleStyle,
    setSubtitles,
  } = useVideoStore()

  const [editingId, setEditingId] = useState<string | null>(null)

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    const ms = Math.floor((seconds % 1) * 100)
    return `${mins}:${secs.toString().padStart(2, "0")}.${ms.toString().padStart(2, "0")}`
  }

  const parseTime = (timeStr: string): number => {
    const parts = timeStr.split(":")
    const mins = parseInt(parts[0] || "0")
    const secsParts = (parts[1] || "0").split(".")
    const secs = parseInt(secsParts[0] || "0")
    const ms = parseInt(secsParts[1] || "0")
    return mins * 60 + secs + ms / 100
  }

  const addSubtitle = () => {
    const lastSubtitle = subtitles[subtitles.length - 1]
    const startTime = lastSubtitle ? lastSubtitle.endTime + 0.5 : 0
    const newSubtitle: Subtitle = {
      id: `sub-${Date.now()}`,
      startTime,
      endTime: Math.min(startTime + 3, videoDuration),
      text: "New subtitle",
    }
    setSubtitles([...subtitles, newSubtitle])
    setEditingId(newSubtitle.id)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
      {/* Video Preview */}
      <div className="lg:col-span-2">
        <VideoPlayer />
      </div>

      {/* Style Panel */}
      <div className="space-y-4">
        <Card className="p-4 bg-card border-border">
          <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <Type className="w-4 h-4 text-primary" />
            Subtitle Style
          </h3>

          <div className="space-y-4">
            {/* Font Family */}
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Font Family</Label>
              <Select
                value={subtitleStyle.fontFamily}
                onValueChange={(value) => setSubtitleStyle({ fontFamily: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {FONTS.map((font) => (
                    <SelectItem key={font.value} value={font.value}>
                      {font.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Font Size */}
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">
                Font Size: {subtitleStyle.fontSize}px
              </Label>
              <Slider
                value={[subtitleStyle.fontSize]}
                min={12}
                max={48}
                step={1}
                onValueChange={(value) => setSubtitleStyle({ fontSize: value[0] })}
              />
            </div>

            {/* Text Color */}
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground flex items-center gap-2">
                <Palette className="w-3 h-3" />
                Text Color
              </Label>
              <div className="flex gap-2">
                {COLORS.map((color) => (
                  <button
                    key={color.value}
                    className={`w-8 h-8 rounded-lg border-2 transition-all ${
                      subtitleStyle.color === color.value
                        ? "border-primary scale-110"
                        : "border-border hover:border-primary/50"
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => setSubtitleStyle({ color: color.value })}
                    title={color.label}
                  />
                ))}
              </div>
            </div>

            {/* Background */}
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Background</Label>
              <Select
                value={subtitleStyle.backgroundColor}
                onValueChange={(value) => setSubtitleStyle({ backgroundColor: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {BACKGROUNDS.map((bg) => (
                    <SelectItem key={bg.value} value={bg.value}>
                      {bg.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Position */}
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground flex items-center gap-2">
                <Move className="w-3 h-3" />
                Position
              </Label>
              <Select
                value={subtitleStyle.position}
                onValueChange={(value: "bottom" | "top" | "middle") =>
                  setSubtitleStyle({ position: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {POSITIONS.map((pos) => (
                    <SelectItem key={pos.value} value={pos.value}>
                      {pos.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      </div>

      {/* Subtitle List */}
      <div className="lg:col-span-3">
        <Card className="p-4 bg-card border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <Captions className="w-4 h-4 text-primary" />
              Subtitles ({subtitles.length})
            </h3>
            <Button size="sm" variant="outline" onClick={addSubtitle}>
              <Plus className="w-4 h-4 mr-1" />
              Add Subtitle
            </Button>
          </div>

          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
            {subtitles.map((subtitle, index) => (
              <div
                key={subtitle.id}
                className={`
                  p-3 rounded-lg border transition-all
                  ${editingId === subtitle.id
                    ? "bg-primary/10 border-primary"
                    : "bg-secondary/50 border-border hover:border-primary/50"
                  }
                `}
                onClick={() => setEditingId(subtitle.id)}
              >
                <div className="flex items-start gap-3">
                  <span className="text-xs text-muted-foreground font-mono w-6">
                    {index + 1}
                  </span>

                  <div className="flex-1 space-y-2">
                    {editingId === subtitle.id ? (
                      <>
                        <Input
                          value={subtitle.text}
                          onChange={(e) =>
                            updateSubtitle(subtitle.id, { text: e.target.value })
                          }
                          className="bg-background"
                          autoFocus
                        />
                        <div className="flex gap-4">
                          <div className="flex items-center gap-2">
                            <Label className="text-xs text-muted-foreground">Start</Label>
                            <Input
                              value={formatTime(subtitle.startTime)}
                              onChange={(e) =>
                                updateSubtitle(subtitle.id, {
                                  startTime: parseTime(e.target.value),
                                })
                              }
                              className="w-24 h-8 text-xs bg-background"
                            />
                          </div>
                          <div className="flex items-center gap-2">
                            <Label className="text-xs text-muted-foreground">End</Label>
                            <Input
                              value={formatTime(subtitle.endTime)}
                              onChange={(e) =>
                                updateSubtitle(subtitle.id, {
                                  endTime: parseTime(e.target.value),
                                })
                              }
                              className="w-24 h-8 text-xs bg-background"
                            />
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-sm text-foreground">{subtitle.text}</p>
                        <p className="text-xs text-muted-foreground font-mono">
                          {formatTime(subtitle.startTime)} → {formatTime(subtitle.endTime)}
                        </p>
                      </>
                    )}
                  </div>

                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteSubtitle(subtitle.id)
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}

            {subtitles.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Captions className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">No subtitles yet</p>
                <p className="text-xs mt-1">Click &quot;Add Subtitle&quot; to create one</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
