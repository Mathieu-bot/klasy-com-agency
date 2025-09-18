"use client"

import { Button } from "@/components/ui/button"
import { headerLinks } from "@/constants/landing"
import { ChevronRightIcon } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function HeaderNav() {
  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground  border-b border-white/10 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <h1 className="text-2xl lg:text-3xl font-baumans font-bold bg-gradient-to-r from-white to-secondary/80 bg-clip-text text-transparent">
              KlasyCom Agency
            </h1>
            <Popover>
              <PopoverTrigger asChild>
                <button className="inline-flex items-center rounded-md px-2 py-1 text-sm lg:text-base/relaxed opacity-90 hover:text-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 transition-colors">
                  Agence de communication pensée pour l'éducation
                  <ChevronRightIcon className="ml-2 w-4 h-4 inline-block" />
                </button>
              </PopoverTrigger>
              <PopoverContent align="start" className="w-[100vw] flex bg-primary border-white/10 text-primary-foreground">
                <div className="space-y-4">
                  <p className="text-base lg:text-lg font-medium">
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
              </PopoverContent>
            </Popover>
          </div>
          <nav className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm lg:text-base">
            {
              headerLinks.map((items) => (
                <a
                  key={items.link}
                  href={items.link}
                  className="px-3 py-1.5 rounded-full bg-white/0 hover:bg-white/10 hover:text-secondary transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                >
                  {items.text}
                </a>
              ))
            }
          </nav>
        </div>
      </div>
    </header>
  )
}


