"use client"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ChevronLeft, ChevronRight } from "lucide-react"
import type { PortfolioProject } from "@/constants/landing"

type ProjectModalProps = {
  open: boolean
  project: PortfolioProject | null
  currentImageIndex: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function ProjectModal({ open, project, currentImageIndex, onClose, onPrev, onNext }: ProjectModalProps) {
  if (!project) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-baumans">{project.title}</DialogTitle>
          <DialogDescription>{project.objective}</DialogDescription>
        </DialogHeader>
        <div className="relative">
          <img
            src={project.images[currentImageIndex] || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-64 object-cover rounded"
          />
          {project.images.length > 1 && (
            <>
              <Button
                variant="outline"
                size="icon"
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-transparent"
                onClick={onPrev}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-transparent"
                onClick={onNext}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-2">
                {project.images.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full ${index === currentImageIndex ? "bg-primary" : "bg-white/50"}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
        <p className="text-muted-foreground">{project.description}</p>
      </DialogContent>
    </Dialog>
  )
}
