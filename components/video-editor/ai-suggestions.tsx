"use client"

import { Sparkles, Scissors, Star, Captions, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useVideoStore } from "@/lib/video-store"

export function AISuggestions() {
  const { aiSuggestions, applySuggestion } = useVideoStore()

  const getIcon = (type: string) => {
    switch (type) {
      case "trim":
        return <Scissors className="w-4 h-4" />
      case "highlight":
        return <Star className="w-4 h-4" />
      case "subtitle":
        return <Captions className="w-4 h-4" />
      default:
        return <Sparkles className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "trim":
        return "bg-chart-3/20 text-chart-3 border-chart-3/30"
      case "highlight":
        return "bg-chart-4/20 text-chart-4 border-chart-4/30"
      case "subtitle":
        return "bg-chart-2/20 text-chart-2 border-chart-2/30"
      default:
        return "bg-primary/20 text-primary border-primary/30"
    }
  }

  return (
    <Card className="p-4 bg-card border-border h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">AI Suggestions</h3>
          <p className="text-xs text-muted-foreground">Smart recommendations</p>
        </div>
      </div>

      <div className="space-y-3">
        {aiSuggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className={`
              p-3 rounded-lg border transition-all
              ${suggestion.applied 
                ? "bg-secondary/30 border-border opacity-60" 
                : "bg-secondary/50 border-border hover:border-primary/50"
              }
            `}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${getTypeColor(suggestion.type)}`}>
                {getIcon(suggestion.type)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-xs capitalize">
                    {suggestion.type}
                  </Badge>
                  {suggestion.applied && (
                    <Badge className="text-xs bg-primary/20 text-primary border-0">
                      <Check className="w-3 h-3 mr-1" />
                      Applied
                    </Badge>
                  )}
                </div>
                
                <p className="text-sm text-foreground mb-1">
                  {suggestion.description}
                </p>
                
                <p className="text-xs text-muted-foreground font-mono">
                  {suggestion.action}
                </p>
              </div>
            </div>

            {!suggestion.applied && (
              <Button
                size="sm"
                variant="outline"
                className="w-full mt-3 hover:bg-primary hover:text-primary-foreground"
                onClick={() => applySuggestion(suggestion.id)}
              >
                Apply Suggestion
              </Button>
            )}
          </div>
        ))}

        {aiSuggestions.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <Sparkles className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No suggestions yet</p>
            <p className="text-xs mt-1">Process a video to get AI suggestions</p>
          </div>
        )}
      </div>
    </Card>
  )
}
