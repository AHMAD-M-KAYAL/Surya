import { Card } from "@/components/ui/card"

export default function GalerijPage() {
  const galleryImages = [
    {
      url: "/elegant-wedding-reception-with-professional-waiter.jpg",
      title: "Bruiloft Service",
      category: "Bruiloften",
    },
    {
      url: "/corporate-event-professional-staff-at-buffet-table.jpg",
      title: "Bedrijfsfeest",
      category: "Zakelijk",
    },
    {
      url: "/indian-wedding-vivaah-ceremony-professional-servic.jpg",
      title: "Vivaah Ceremonie",
      category: "Cultureel",
    },
    {
      url: "/elegant-table-setting-luxury-event-professional-di.jpg",
      title: "Fine Dining Setup",
      category: "Catering",
    },
    {
      url: "/professional-bartender-serving-cocktails-at-elegan.jpg",
      title: "Bar Service",
      category: "Diensten",
    },
    {
      url: "/outdoor-garden-party-professional-waitstaff-servin.jpg",
      title: "Tuinfeest",
      category: "Feesten",
    },
    {
      url: "/baby-shower-elegant-setup-with-professional-hostes.jpg",
      title: "Babyshower",
      category: "Familie",
    },
    {
      url: "/business-conference-professional-catering-service.jpg",
      title: "Conferentie",
      category: "Zakelijk",
    },
    {
      url: "/elegant-reception-desk-professional-host-and-hoste.jpg",
      title: "Receptie Service",
      category: "Diensten",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background animate-fade-in" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center animate-slide-in-up">
            <div className="inline-block mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <span className="text-sm font-medium text-primary">Galerij</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
              Onze Evenementen In Beeld
            </h1>
            <p className="text-xl text-muted-foreground text-pretty">
              Een impressie van de diverse evenementen die wij hebben mogen verzorgen
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {galleryImages.map((image, i) => (
              <Card
                key={i}
                className={`group overflow-hidden hover-lift animate-scale-in animate-delay-${Math.min((i + 1) * 50, 600)}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={image.url || "/placeholder.svg"}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-medium mb-2">
                      {image.category}
                    </div>
                    <h3 className="text-white font-semibold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-serif font-bold text-foreground text-center mb-12 animate-slide-in-up">
              Onze Resultaten
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "500+", label: "Evenementen Verzorgd" },
                { value: "1000+", label: "Tevreden Gasten" },
                { value: "15+", label: "Jaar Ervaring" },
                { value: "50+", label: "Professionals" },
              ].map((stat, i) => (
                <div key={i} className={`text-center animate-scale-in animate-delay-${(i + 1) * 100}`}>
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
