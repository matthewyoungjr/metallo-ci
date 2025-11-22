import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"
import { MapPin, Phone, Mail } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-4 flex flex-col items-center">
            <h3 className="text-xl font-bold text-primary">METALLO</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              {SITE_CONFIG.description}. Experts en ferronnerie et menuiserie aluminium.
            </p>
          </div>

          <div className="space-y-4 flex flex-col items-center">
            <h3 className="font-semibold">Liens Rapides</h3>
            <ul className="space-y-2 text-sm">
              {SITE_CONFIG.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                    {item.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={SITE_CONFIG.links.immobilier}
                  target="_blank"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Immobilier
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4 flex flex-col items-center">
            <h3 className="font-semibold">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li className="flex items-center justify-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${SITE_CONFIG.contact.phone}`} className="hover:text-primary">
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-center justify-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0" />
                <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-primary">
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Metallo. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
