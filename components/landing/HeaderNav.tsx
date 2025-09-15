"use client"

import { Button } from "@/components/ui/button"

export default function HeaderNav() {
  return (
    <header className="bg-primary text-primary-foreground sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-baumans font-bold">KlasyCom Agency</h1>
            <p className="text-sm lg:text-base opacity-90">Agence de communication pensée pour l'éducation</p>
          </div>
          <nav className="flex flex-wrap gap-4 text-sm lg:text-base">
            <a href="#home" className="hover:text-secondary transition-colors">
              Accueil
            </a>
            <a href="#services" className="hover:text-secondary transition-colors">
              Nos Services & Réalisations
            </a>
            <a href="#why" className="hover:text-secondary transition-colors">
              Pourquoi nous choisir ?
            </a>
            <a href="#contact" className="hover:text-secondary transition-colors">
              Nous contacter
            </a>
          </nav>
        </div>
        <div className="mt-6">
          <p className="text-lg lg:text-xl mb-4 font-medium">
            Nous valorisons vos projets digitaux par des messages clairs et impactants.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
              <a href="https://calendly.com/josia-designs/30min" target="_blank" rel="noopener noreferrer">
                Consultation gratuite — 30 min
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
            >
              Voir nos réalisations
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
