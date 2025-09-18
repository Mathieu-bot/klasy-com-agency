"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Globe, Palette, TrendingUp } from "lucide-react"
import { portfolio, type PortfolioProject } from "@/constants/landing"

type ServicesSectionProps = {
  onSelectProject: (project: PortfolioProject) => void
}

export default function ServicesSection({ onSelectProject }: ServicesSectionProps) {
  return (
    <section id="services" className="py-16 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-baumans font-bold text-center mb-12 text-primary">
          Services & Réalisations
        </h2>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sites web & Applications */}
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <Globe className="h-8 w-8 text-primary" />
                <CardTitle className="text-xl font-baumans">Sites web & Applications mobiles</CardTitle>
              </div>
              <CardDescription className="text-base">L'outil indispensable pour votre projet.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Site vitrine</Badge>
                  <Badge variant="secondary">Site sur-mesure</Badge>
                  <Badge variant="secondary">Plateforme de gestion</Badge>
                  <Badge variant="secondary">E-commerce</Badge>
                  <Badge variant="secondary">E-learning</Badge>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Nos engagements :</h4>
                  <ul className="space-y-1 text-sm">
                    <li>✓ Expérience fluide (UX)</li>
                    <li>✓ SEO optimisé</li>
                    <li>✓ Performance & sécurité</li>
                  </ul>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full mt-4">Voir nos réalisations →</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader className="sticky top-0 bg-background p-4">
                      <DialogTitle className="font-baumans">Réalisations - Sites web & Applications</DialogTitle>
                    </DialogHeader>
                    <div className="grid md:grid-cols-2 gap-4">
                      {portfolio.web.map((project) => (
                        <Card
                          key={project.id}
                          className="cursor-pointer hover:shadow-lg transition-shadow"
                          onClick={() => {
                            onSelectProject(project)
                          }}
                        >
                          <CardContent className="p-4">
                            <img src={project.images[0] || "/placeholder.svg"} alt={project.title} className="w-full h-32 object-cover rounded mb-3" />
                            <h4 className="font-semibold mb-2">{project.title}</h4>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* Communication visuelle */}
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <Palette className="h-8 w-8 text-primary" />
                <CardTitle className="text-xl font-baumans">Communication visuelle</CardTitle>
              </div>
              <CardDescription className="text-base">On donne de l'éclat à votre identité.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Identité visuelle</Badge>
                  <Badge variant="secondary">Logo</Badge>
                  <Badge variant="secondary">Charte graphique</Badge>
                  <Badge variant="secondary">Affiches</Badge>
                  <Badge variant="secondary">Flyers</Badge>
                  <Badge variant="secondary">Thumbnails</Badge>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Nos engagements :</h4>
                  <ul className="space-y-1 text-sm">
                    <li>✓ Clarté et cohérence</li>
                    <li>✓ Créativité utile</li>
                    <li>✓ Impact visuel</li>
                  </ul>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full mt-4">Voir nos réalisations →</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader className="sticky top-0 bg-background p-4">
                      <DialogTitle className="font-baumans">Réalisations - Communication visuelle</DialogTitle>
                    </DialogHeader>
                    <div className="grid md:grid-cols-2 gap-4">
                      {portfolio.visual.map((project) => (
                        <Card
                          key={project.id}
                          className="cursor-pointer hover:shadow-lg transition-shadow"
                          onClick={() => {
                            onSelectProject(project)
                          }}
                        >
                          <CardContent className="p-4">
                            <img src={project.images[0] || "/placeholder.svg"} alt={project.title} className="w-full h-32 object-cover rounded mb-3" />
                            <h4 className="font-semibold mb-2">{project.title}</h4>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>

          {/* Stratégie marketing */}
          <Card className="border-2 hover:border-primary transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
                <CardTitle className="text-xl font-baumans">Stratégie marketing & Social Media</CardTitle>
              </div>
              <CardDescription className="text-base">Laissons vos résultats parler.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Community management</Badge>
                  <Badge variant="secondary">Campagnes ads</Badge>
                  <Badge variant="secondary">Calendrier éditorial</Badge>
                  <Badge variant="secondary">SEO contenu</Badge>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-primary">Nos engagements :</h4>
                  <ul className="space-y-1 text-sm">
                    <li>✓ Visibilité qui convertit</li>
                    <li>✓ Suivi et mesure (analytics)</li>
                  </ul>
                </div>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full mt-4">Voir nos réalisations →</Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader className="sticky top-0 bg-background p-4">
                      <DialogTitle className="font-baumans">Réalisations - Marketing & Social Media</DialogTitle>
                    </DialogHeader>
                    <div className="grid md:grid-cols-2 gap-4">
                      {portfolio.marketing.map((project) => (
                        <Card
                          key={project.id}
                          className="cursor-pointer hover:shadow-lg transition-shadow"
                          onClick={() => {
                            onSelectProject(project)
                          }}
                        >
                          <CardContent className="p-4">
                            <img src={project.images[0] || "/placeholder.svg"} alt={project.title} className="w-full h-32 object-cover rounded mb-3" />
                            <h4 className="font-semibold mb-2">{project.title}</h4>
                            <p className="text-sm text-muted-foreground">{project.description}</p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
