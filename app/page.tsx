import {
  Phone,
  User,
  Sparkles,
  Calendar,
  Users,
  ArrowRight,
  Star,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background z-0 animate-in fade-in duration-1000" />
        <img
          src="/elegant-event-waiter-serving-champagne-professiona.jpg"
          alt="Professional event service"
          className="absolute inset-0 w-full h-full object-cover opacity-15 z-0 scale-105 animate-in zoom-in duration-1000"
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-in slide-in-from-bottom-10 duration-1000">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 animate-in slide-in-from-top-5 duration-700">
              <span className="text-sm font-medium text-primary">
                Premium Event Services
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground mb-6 text-balance animate-in slide-in-from-bottom-8 duration-1000 delay-200">
              Wij regelen het,
              <br />u geniet
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty leading-relaxed animate-in slide-in-from-bottom-6 duration-1000 delay-300">
              Professionele bediening en organisatie voor elk evenement. Van
              intieme feesten tot grootschalige evenementen.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
              <Button size="lg" className="text-base group" asChild>
                <Link href="/contact">
                  Plan een Afspraak
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-transparent"
                asChild
              >
                <Link href="/diensten">Bekijk Diensten</Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-primary/30 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30 border-y border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "15+", label: "Jaar Ervaring" },
              { value: "500+", label: "Evenementen" },
              { value: "1000+", label: "Tevreden Klanten" },
              { value: "50+", label: "Professionals" },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="diensten" className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
              Onze Diensten
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Professionele service op maat voor elk evenement
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: User,
                title: "Bedienend Personeel",
                description:
                  "Professioneel opgeleide medewerkers voor particulier en zakelijk.",
                features: [
                  "Ervaren bediening",
                  "Flexibel inzetbaar",
                  "Representatief",
                ],
              },
              {
                icon: Sparkles,
                title: "Receptie Service",
                description:
                  "Complete dienstverlening op maat voor uw evenement.",
                features: [
                  "Welkom ontvangst",
                  "Gastenregistratie",
                  "Garderobe service",
                ],
              },
              {
                icon: Users,
                title: "Gastheer / Gastvrouw",
                description:
                  "Professionele host service om uw gasten te verwelkomen.",
                features: [
                  "Persoonlijke aandacht",
                  "Professionele uitstraling",
                  "Meertalig",
                ],
              },
            ].map((service, i) => (
              <Card
                key={i}
                className="group p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border hover:border-primary/50"
              >
                <div className="mb-6 inline-flex p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/diensten">
                Bekijk Alle Diensten
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="over-ons" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl transform rotate-3 group-hover:rotate-6 transition-transform duration-300" />
              <img
                src="/luxury-event-setup-elegant-table-setting.jpg"
                alt="Elegant event setup"
                className="relative rounded-3xl shadow-2xl w-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>

            <div className="space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <span className="text-sm font-medium text-primary">
                  Onze Missie
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">
                Wij maken van elk evenement een succes
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Doordat Surya bediening & Service samen werkt met verschillende
                partners is het mogelijk om gebruik te maken van hoge kortingen.
                Het is dus mogelijk om via ons netwerk in contact te komen met
                één van onze partners.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-2 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors">
                  <div className="text-3xl font-bold text-primary">15+</div>
                  <div className="text-sm text-muted-foreground">
                    Jaar Ervaring
                  </div>
                </div>
                <div className="space-y-2 p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">
                    Evenementen
                  </div>
                </div>
              </div>

              <Button
                size="lg"
                variant="outline"
                className="mt-4 bg-transparent"
                asChild
              >
                <Link href="/over-ons">Lees Meer Over Ons</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
              Wat Onze Klanten Zeggen
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Ervaringen van tevreden klanten
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah & Mohammed",
                event: "Bruiloft",
                rating: 5,
                text: "Surya heeft onze bruiloft perfect geregeld. Het personeel was professioneel en vriendelijk. Onze gasten waren zeer tevreden!",
              },
              {
                name: "Jan de Vries",
                event: "Bedrijfsfeest",
                rating: 5,
                text: "Uitstekende service voor ons bedrijfsevenement. Alles verliep vlekkeloos en het team was zeer flexibel.",
              },
              {
                name: "Priya Sharma",
                event: "Vivaah",
                rating: 5,
                text: "Fantastische ervaring! Ze begrijpen de culturele aspecten perfect en hebben ons event tot een succes gemaakt.",
              },
            ].map((testimonial, i) => (
              <Card
                key={i}
                className="p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  "{testimonial.text}"
                </p>
                <div className="pt-4 border-t border-border">
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.event}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Event Types */}
      <section id="evenementen" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 text-balance">
              Wij verzorgen alle soorten evenementen
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Van culturele feesten tot zakelijke evenementen
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {[
              "Vivaah",
              "Bhatwaan",
              "Moeran",
              "Nikaah",
              "Trouwerij",
              "Verjaardag",
              "Bedrijfsfeest",
              "Babyshower",
              "Kraamfeest",
              "Jubileum",
              "Tuinfeest",
              "Opening",
            ].map((event, i) => (
              <Card
                key={i}
                className="group p-6 hover:shadow-md transition-all duration-300 hover:border-primary/50 hover:-translate-y-1"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                  <span className="text-foreground font-medium">{event}</span>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/evenementen">
                Ontdek Meer Evenementen
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-background to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(white,transparent_85%)]" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
              Binnenkort een feest?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Neem contact met ons op en ontdek hoe wij uw evenement
              onvergetelijk kunnen maken
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-base group" asChild>
                <Link href="/contact">
                  Neem Contact Op
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="tel:+31646862864">
                  <Phone className="mr-2 h-4 w-4" />
                  Bel Direct
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
