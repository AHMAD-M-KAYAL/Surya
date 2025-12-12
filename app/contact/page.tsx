"use client"

import type React from "react"

import { Phone, Mail, Clock, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    eventType: "",
    eventDate: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    // Handle form submission
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">Contact</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
              Laten We In Contact Komen
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Heeft u vragen of wilt u een vrijblijvende offerte? Neem gerust contact met ons op
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Telefoon</h3>
                    <a
                      href="tel:+31646862864"
                      className="text-muted-foreground hover:text-primary transition-colors block"
                    >
                      +31 (0)6 4686 2864
                    </a>
                    <a
                      href="tel:+31317641188"
                      className="text-muted-foreground hover:text-primary transition-colors block"
                    >
                      +31 (0)6 3176 4188
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Email</h3>
                    <a
                      href="mailto:info@surya-bediening.nl"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      info@surya-bediening.nl
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-2">Bereikbaarheid</h3>
                    <p className="text-muted-foreground text-sm">Ma - Vr: 09:00 - 18:00</p>
                    <p className="text-muted-foreground text-sm">Za: 10:00 - 16:00</p>
                    <p className="text-muted-foreground text-sm">Zo: Op afspraak</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-background">
                <h3 className="font-semibold text-foreground mb-3">Snelle Reactie</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Wij streven ernaar om binnen 24 uur te reageren op uw aanvraag
                </p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <span>Meestal binnen 4 uur</span>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="p-8">
                <h2 className="text-2xl font-serif font-bold text-foreground mb-6">Vraag Een Offerte Aan</h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">Naam *</Label>
                      <Input
                        id="name"
                        placeholder="Uw volledige naam"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="uw.email@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Telefoon *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+31 6 1234 5678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="eventType">Type Evenement *</Label>
                      <Input
                        id="eventType"
                        placeholder="Bijv. Bruiloft, Verjaardag, etc."
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="eventDate">Datum Evenement</Label>
                    <Input
                      id="eventDate"
                      type="date"
                      value={formData.eventDate}
                      onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Uw Bericht *</Label>
                    <Textarea
                      id="message"
                      placeholder="Vertel ons meer over uw evenement en uw wensen..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full group">
                    Verzenden
                    <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <p className="text-sm text-muted-foreground text-center">
                    Door dit formulier in te vullen gaat u akkoord met ons privacybeleid
                  </p>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-serif font-bold text-foreground mb-6">Of Bel Direct</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Liever direct contact? Bel ons voor een vrijblijvend gesprek
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <a href="tel:+31646862864">
                  <Phone className="mr-2 h-5 w-5" />
                  +31 (0)6 4686 2864
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="tel:+31317641188">
                  <Phone className="mr-2 h-5 w-5" />
                  +31 (0)6 3176 4188
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
