import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { testimonials, why } from "@/constants/landing"

export default function WhySection() {
  return (
    <section id="why" className="py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl lg:text-4xl font-baumans font-bold text-center mb-12 text-primary">
          Pourquoi nous choisir ?
        </h2>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {why.map((item, idx) => {
            const Icon = item.icon
            return (
              <Card key={idx} className="text-center border-2 hover:border-primary transition-colors">
                <CardContent className="p-6">
                  <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-baumans font-bold mb-3">{item.title}</h3>
                  <p>{item.text}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-baumans font-bold text-center mb-8 text-primary">Témoignages</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((p, i) => (
              <Card key={i} className="bg-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={p.img} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <div className="flex mb-1">
                        {[...Array(5)].map((_, i2) => (
                          <Star key={i2} className="h-4 w-4 fill-secondary text-secondary" />
                        ))}
                      </div>
                      <p className="font-semibold text-sm">{p.name}</p>
                    </div>
                  </div>
                  <p className="italic">
                    {p.text}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <a href="https://calendly.com/josia-designs/30min" target="_blank" rel="noopener noreferrer">
              Réservez votre consultation gratuite — 30 min
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
