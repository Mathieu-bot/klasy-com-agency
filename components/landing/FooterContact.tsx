"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageCircle } from "lucide-react"

export default function FooterContact() {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)
  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    serviceType: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowSuccessMessage(true)
    setFormData({ lastName: "", firstName: "", serviceType: "", email: "", phone: "", message: "" })
  }

  return (
    <footer id="contact" className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-baumans font-bold mb-6">Contactez-nous</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5" />
                <a href="mailto:contact@klasycom.com" className="hover:text-secondary transition-colors">
                  contact@klasycom.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5" />
                <a
                  href="https://wa.me/261348233625"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-secondary transition-colors"
                >
                  +261 34 82 336 25
                </a>
              </div>
            </div>

            <div className="mt-8">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  >
                    Demander un devis
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle className="font-baumans">Demander un devis</DialogTitle>
                  </DialogHeader>

                  {showSuccessMessage ? (
                    <div className="text-center py-8">
                      <div className="bg-green-100 text-green-800 p-4 rounded-lg mb-4">
                        <p className="font-semibold">Bonjour {formData.firstName || "cher client"} !</p>
                        <p>Merci ! Votre message est bien reçu.</p>
                        <p>L'équipe Klasycom vous contactera sous 48h.</p>
                        <p>Hâte de collaborer avec vous !</p>
                      </div>
                      <div className="flex gap-3 justify-center">
                        <Button asChild>
                          <a href="mailto:contact@klasycom.com">
                            <Mail className="h-4 w-4 mr-2" />
                            Email
                          </a>
                        </Button>
                        <Button asChild variant="outline">
                          <a href="https://wa.me/261348233625" target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="h-4 w-4 mr-2" />
                            WhatsApp
                          </a>
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="lastName">Nom *</Label>
                          <Input
                            id="lastName"
                            required
                            value={formData.lastName}
                            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label htmlFor="firstName">Prénom *</Label>
                          <Input
                            id="firstName"
                            required
                            value={formData.firstName}
                            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="serviceType">Type de service *</Label>
                        <Select
                          value={formData.serviceType}
                          onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Sélectionnez un service" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="web">Sites web & Applications</SelectItem>
                            <SelectItem value="visual">Communication visuelle</SelectItem>
                            <SelectItem value="marketing">Stratégie marketing & Social Media</SelectItem>
                            <SelectItem value="autre">Autre</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>

                      <div>
                        <Label htmlFor="phone">Téléphone (facultatif)</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                      </div>

                      <div>
                        <Label htmlFor="message">Message (facultatif)</Label>
                        <Textarea
                          id="message"
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        />
                      </div>

                      <Button type="submit" className="w-full">
                        Envoyer la demande
                      </Button>
                    </form>
                  )}
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <div className="text-center md:text-right">
            <h3 className="text-2xl font-baumans font-bold mb-4">KlasyCom Agency</h3>
            <p className="text-lg mb-4">Valoriser l'Éducation, Façonner l'Avenir</p>
            <p className="opacity-90">
              Agence de communication pensée pour l'éducation, mais ouverte à tous les secteurs avec authenticité et
              bienveillance.
            </p>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center">
          <p>&copy; 2025 KlasyCom Agency. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
