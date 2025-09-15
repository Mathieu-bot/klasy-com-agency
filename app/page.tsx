"use client"

import { useState } from "react"
import MiniDiscussion from "@/components/landing/Minidiscussion"
import HeaderNav from "@/components/landing/HeaderNav"
import AboutSection from "@/components/landing/AboutSection"
import ServicesSection from "@/components/landing/ServicesSection"
import ProjectModal from "@/components/landing/ProjectModal"
import WhySection from "@/components/landing/WhySection"
import FooterContact from "@/components/landing/FooterContact"
import type { PortfolioProject } from "@/constants/landing"

export default function KlasyComWebsite() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev === selectedProject.images.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedProject.images.length - 1 : prev - 1))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <HeaderNav />
      <AboutSection />
      <MiniDiscussion />
      <ServicesSection
        onSelectProject={(project) => {
          setSelectedProject(project)
          setCurrentImageIndex(0)
        }}
      />
      <ProjectModal
        open={!!selectedProject}
        project={selectedProject}
        currentImageIndex={currentImageIndex}
        onClose={() => setSelectedProject(null)}
        onPrev={prevImage}
        onNext={nextImage}
      />
      <WhySection />
      <FooterContact />
    </div>
  )
}
