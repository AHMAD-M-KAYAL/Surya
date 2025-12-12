import Link from "next/link"
import { Sparkles, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl mx-auto">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="text-xl font-serif font-semibold text-foreground">Surya</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Professionele bediening en organisatie voor elk evenement. Wij maken van uw feest een onvergetelijke
              ervaring.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <a href="tel:+31646862864" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone className="h-4 w-4" />
                +31 (0)6 4686 2864
              </a>
              <a href="tel:+31317641188" className="flex items-center gap-2 hover:text-foreground transition-colors">
                <Phone className="h-4 w-4" />
                +31 (0)6 3176 4188
              </a>
              <a
                href="mailto:info@surya-bediening.nl"
                className="flex items-center gap-2 hover:text-foreground transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@surya-bediening.nl
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Navigatie</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <Link href="/" className="block hover:text-foreground transition-colors">
                Home
              </Link>
              <Link href="/diensten" className="block hover:text-foreground transition-colors">
                Diensten
              </Link>
              <Link href="/evenementen" className="block hover:text-foreground transition-colors">
                Evenementen
              </Link>
              <Link href="/galerij" className="block hover:text-foreground transition-colors">
                Galerij
              </Link>
              <Link href="/over-ons" className="block hover:text-foreground transition-colors">
                Over Ons
              </Link>
              <Link href="/contact" className="block hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Onze Kwaliteiten</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Representatief
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Flexibel Inzetbaar
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Netjes & Secuur
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                Betrouwbaar
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Surya Bediening & Service. Alle rechten voorbehouden.</p>
        </div>
      </div>
    </footer>
  )
}
