import { Calendar, Sparkles, Heart, Baby, Briefcase, Gift, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function EvenementenPage() {
  const eventCategories = [
    {
      icon: Heart,
      title: "Culturele Bruiloften",
      description: "Wij hebben uitgebreide ervaring met diverse culturele bruiloften en ceremonies.",
      events: [
        {
          name: "Vivaah (Hindu Bruiloft)",
          details: "Complete service voor Hindu huwelijksceremonie inclusief receptie",
        },
        { name: "Bhatwaan", details: "Speciale ceremonie met volledige catering coördinatie" },
        { name: "Moeran", details: "Traditionele ceremonie met professionele bediening" },
        { name: "Nikaah (Islamitische Bruiloft)", details: "Respectvolle service voor islamitische huwelijken" },
        { name: "Westerse Trouwerij", details: "Van intieme ceremonies tot grote recepties" },
      ],
    },
    {
      icon: Gift,
      title: "Feesten & Vieringen",
      description: "Van verjaardagen tot jubilea, wij maken elk feest speciaal.",
      events: [
        { name: "Verjaardagsfeesten", details: "Van kinderfeesten tot grote verjaardagen" },
        { name: "Jubilea", details: "Huwelijksjubilea en bedrijfsjubilea" },
        { name: "Tuinfeesten", details: "Outdoor events met volledige service" },
        { name: "Themafeesten", details: "Creatieve events met aangepaste service" },
      ],
    },
    {
      icon: Baby,
      title: "Baby & Familie Events",
      description: "Speciale momenten verdienen speciale aandacht.",
      events: [
        { name: "Babyshower", details: "Intieme bijeenkomsten met persoonlijke touch" },
        { name: "Kraamfeest", details: "Service voor familie en vrienden" },
        { name: "Eerste Verjaardag", details: "Onvergetelijke eerste verjaardag" },
        { name: "Naamgevingsceremonie", details: "Diverse culturele tradities" },
      ],
    },
    {
      icon: Briefcase,
      title: "Zakelijke Evenementen",
      description: "Professionele service voor uw bedrijfsevenementen.",
      events: [
        { name: "Bedrijfsfeesten", details: "Van teamuitjes tot eindejaarsfeesten" },
        { name: "Netwerk Events", details: "Recepties en borrels" },
        { name: "Openingen", details: "Bedrijfs- en winkelopeningenuren" },
        { name: "Conferenties", details: "Catering service tijdens zakelijke bijeenkomsten" },
        { name: "Product Launches", details: "Professionele presentatie van uw producten" },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">Evenementen</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
              Elk Evenement, Perfect Verzorgd
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Van culturele bruiloften tot zakelijke events. Wij hebben ervaring met diverse evenementen en culturen.
            </p>
          </div>
        </div>
      </section>

      {/* Event Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="space-y-16 max-w-6xl mx-auto">
            {eventCategories.map((category, i) => (
              <div
                key={i}
                className="animate-in slide-in-from-bottom-8 duration-700"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <Card className="p-8 md:p-12 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-6 mb-8">
                    <div className="p-4 rounded-xl bg-primary/10">
                      <category.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-3xl font-serif font-bold text-foreground mb-3">{category.title}</h2>
                      <p className="text-lg text-muted-foreground">{category.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    {category.events.map((event, j) => (
                      <div
                        key={j}
                        className="group p-5 rounded-lg border border-border hover:border-primary/50 hover:bg-muted/30 transition-all duration-300"
                      >
                        <div className="flex items-start gap-3">
                          <Calendar className="h-5 w-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                          <div>
                            <h3 className="font-semibold text-foreground mb-1">{event.name}</h3>
                            <p className="text-sm text-muted-foreground">{event.details}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">Hoe Het Werkt</h2>
            <p className="text-lg text-muted-foreground">Van eerste contact tot perfect uitgevoerd evenement</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {[
              { step: "01", title: "Contact", description: "Neem contact op voor een kennismaking" },
              { step: "02", title: "Advies", description: "Wij adviseren over de beste service voor uw event" },
              { step: "03", title: "Offerte", description: "U ontvangt een vrijblijvende offerte" },
              { step: "04", title: "Uitvoering", description: "Wij zorgen voor perfecte uitvoering" },
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="mb-6 mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl font-bold text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto p-12 text-center bg-gradient-to-br from-primary/10 to-background">
            <Sparkles className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Plant U Binnenkort Een Evenement?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Laat ons u helpen om van uw evenement een onvergetelijke ervaring te maken
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Plan Een Afspraak
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/diensten">Bekijk Onze Diensten</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
