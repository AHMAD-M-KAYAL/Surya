import { User, Sparkles, Users, ChefHat, Utensils, Wine, CheckCircle2, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"

export default function DienstenPage() {
  const services = [
    {
      icon: User,
      title: "Bedienend Personeel",
      description:
        "Professioneel opgeleide medewerkers die uw gasten met een glimlach bedienen. Onze bediening is representatief, flexibel inzetbaar en heeft ruime ervaring met diverse evenementen.",
      features: [
        "Ervaren bediening voor elk type evenement",
        "Kennis van diverse keukens en culturen",
        "Flexibel inzetbaar op korte termijn",
        "Representatieve uitstraling",
        "Hygiëne certificering",
      ],
      price: "Vanaf €25 per uur",
    },
    {
      icon: Sparkles,
      title: "Receptie Service",
      description:
        "Complete receptieservice voor uw evenement. Van welkomstdrankjes tot garderobe service, wij zorgen ervoor dat uw gasten zich vanaf het begin welkom voelen.",
      features: [
        "Welkom ontvangst van gasten",
        "Gastenregistratie",
        "Garderobe service",
        "Informatieverstrekking",
        "Coördinatie gasten",
      ],
      price: "Op aanvraag",
    },
    {
      icon: Users,
      title: "Gastheer / Gastvrouw",
      description:
        "Professionele gastvrouwen en gastheren die uw gasten verwelkomen en begeleiden. Perfect voor bedrijfsevenementen, bruiloften en recepties.",
      features: [
        "Persoonlijke aandacht voor uw gasten",
        "Professionele en representatieve uitstraling",
        "Meertalig (Nederlands, Engels, Hindi, Urdu)",
        "Event coördinatie",
        "Protocol kennis",
      ],
      price: "Vanaf €30 per uur",
    },
    {
      icon: ChefHat,
      title: "Keuken Assistentie",
      description:
        "Ondersteuning in de keuken voor uw evenement. Van voorbereidingen tot serveren, wij zorgen dat alles soepel verloopt.",
      features: [
        "Keuken voorbereiding",
        "Food plating en presentatie",
        "Buffet management",
        "Afwas en opruimen",
        "HACCP gecertificeerd",
      ],
      price: "Vanaf €22 per uur",
    },
    {
      icon: Utensils,
      title: "Cateringcoördinatie",
      description:
        "Volledige coördinatie van uw catering. Via ons netwerk kunnen we u in contact brengen met betrouwbare cateraars en de service volledig verzorgen.",
      features: [
        "Cateraar selectie en advies",
        "Menu planning ondersteuning",
        "Coördinatie met cateraars",
        "Service tijdens evenement",
        "Netwerk van betrouwbare partners",
      ],
      price: "Op aanvraag",
    },
    {
      icon: Wine,
      title: "Bar Service",
      description:
        "Professionele bar service voor uw evenement. Van cocktails tot standaard drankjes, wij zorgen voor een vlotte service.",
      features: [
        "Professionele bartenders",
        "Cocktail service",
        "Wijn en dranken kennis",
        "Bar setup en onderhoud",
        "Verantwoord alcohol schenken",
      ],
      price: "Vanaf €28 per uur",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background animate-fade-in" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center animate-slide-in-up">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">Onze Diensten</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
              Professionele Service Voor Elk Evenement
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Van bedienend personeel tot complete event coördinatie. Wij bieden een breed scala aan services om uw
              evenement tot een succes te maken.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {services.map((service, i) => (
              <Card
                key={i}
                className={`group p-8 hover-lift border-border hover:border-primary/50 animate-slide-in-up animate-delay-${Math.min((i + 1) * 100, 600)}`}
              >
                <div className="mb-6 inline-flex p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>

                <h3 className="text-2xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">{service.description}</p>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-2">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-lg font-semibold text-primary">{service.price}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-12 text-center animate-slide-in-up">
              Waarom Surya Kiezen?
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Ervaring",
                  description: "Meer dan 15 jaar ervaring in het verzorgen van diverse evenementen.",
                },
                {
                  title: "Flexibiliteit",
                  description: "Wij passen ons aan uw wensen en beschikbaar op korte termijn.",
                },
                {
                  title: "Kwaliteit",
                  description: "Professioneel personeel met passie voor service en gastvrijheid.",
                },
                {
                  title: "Betrouwbaar",
                  description: "Wij staan garant voor een vlekkeloze uitvoering van uw evenement.",
                },
                {
                  title: "Netwerk",
                  description: "Toegang tot ons uitgebreide netwerk van partners en leveranciers.",
                },
                {
                  title: "Maatwerk",
                  description: "Elke opdracht is uniek en krijgt persoonlijke aandacht.",
                },
              ].map((item, i) => (
                <Card key={i} className={`p-6 text-center hover-lift animate-scale-in animate-delay-${(i + 1) * 100}`}>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto p-12 text-center bg-gradient-to-br from-primary/10 to-background animate-scale-in">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Heeft U Een Vraag Over Onze Diensten?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Neem contact met ons op voor een vrijblijvende offerte of advies
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Vraag Offerte Aan
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="tel:+31646862864">Bel +31 (0)6 4686 2864</Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}
