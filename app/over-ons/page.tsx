import { Sparkles, Users, Heart, Award, Target, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function OverOnsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">Over Surya</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
              Passie Voor Perfecte Evenementen
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Met meer dan 15 jaar ervaring maken wij van elk evenement een onvergetelijke ervaring
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300" />
              <img
                src="/luxury-event-setup-elegant-table-setting.jpg"
                alt="Surya team at work"
                className="relative rounded-3xl shadow-2xl w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold text-foreground">Ons Verhaal</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Surya Bediening & Service is ontstaan uit een passie voor gastvrijheid en het verlangen om evenementen
                  tot een succes te maken. Wat begon als een klein initiatief is uitgegroeid tot een betrouwbare partner
                  voor honderden klanten.
                </p>
                <p>
                  Wij begrijpen dat elk evenement uniek is en verdient daarom persoonlijke aandacht. Of het nu gaat om
                  een intiem familiefeest of een grootschalig bedrijfsevenement, wij benaderen elke opdracht met
                  dezelfde toewijding en professionaliteit.
                </p>
                <p>
                  Door samen te werken met verschillende partners kunnen wij onze klanten van hoge kwaliteit service
                  voorzien tegen concurrerende prijzen. Ons netwerk stelt ons in staat om flexibel te zijn en
                  maatoplossingen te bieden.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-16">Onze Waarden</h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Passie",
                  description: "Wij hebben oprechte passie voor wat wij doen en dat is merkbaar in onze service.",
                },
                {
                  icon: Users,
                  title: "Teamwork",
                  description:
                    "Samen met ons team en partners zorgen wij voor een vlekkeloze uitvoering van uw evenement.",
                },
                {
                  icon: Award,
                  title: "Kwaliteit",
                  description:
                    "Wij streven naar de hoogste kwaliteit in alles wat wij doen, van service tot presentatie.",
                },
                {
                  icon: CheckCircle2,
                  title: "Betrouwbaarheid",
                  description: "U kunt op ons rekenen. Wij staan garant voor onze afspraken en beloftes.",
                },
                {
                  icon: Sparkles,
                  title: "Creativiteit",
                  description: "Wij denken met u mee en bieden creatieve oplossingen voor uw evenement.",
                },
                {
                  icon: Target,
                  title: "Resultaat",
                  description: "Uw tevredenheid is ons doel. Wij werken resultaatgericht en klantvriendelijk.",
                },
              ].map((value, i) => (
                <Card
                  key={i}
                  className="p-8 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Qualities */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-6">Ons Team</h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              Wij werken met een team van ervaren professionals die elk hun eigen expertise inbrengen
            </p>

            <Card className="p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-6">Onze Professionals Zijn:</h3>
                  <div className="space-y-4">
                    {[
                      "Representatief en professioneel",
                      "Ervaren in diverse culturen",
                      "Flexibel en proactief",
                      "Gastgericht en vriendelijk",
                      "Gecertificeerd en getraind",
                      "Meertalig (NL, EN, HI, UR)",
                    ].map((quality, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{quality}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <img
                    src="/professional-diverse-team-of-event-staff-smiling.jpg"
                    alt="Surya team"
                    className="rounded-2xl shadow-lg w-full object-cover"
                  />
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-6">Wilt U Met Ons Samenwerken?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Neem contact met ons op om te ontdekken hoe wij uw evenement tot een succes kunnen maken
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">Neem Contact Op</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/diensten">Bekijk Onze Diensten</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
