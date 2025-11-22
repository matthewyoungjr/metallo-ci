import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react"
import { SITE_CONFIG } from "@/lib/constants"

export const metadata: Metadata = {
  title: "Contact - Metallo Construction",
  description: "Contactez Metallo Construction pour vos projets de ferronnerie et menuiserie aluminium à Abidjan.",
}

export default function ContactPage() {
  return (
    <div className="container pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">Contactez-nous</h1>
        <p className="text-xl text-muted-foreground">
          Une question ? Un projet ? Notre équipe est à votre écoute pour vous accompagner.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                Discussion Instantanée
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Le moyen le plus rapide de nous joindre. Cliquez ci-dessous pour démarrer une conversation WhatsApp avec
                notre équipe.
              </p>
              <Button asChild size="lg" className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white border-none">
                <Link href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`} target="_blank">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Discuter sur WhatsApp
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-primary" />
                Appelez-nous
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">Préférez-vous parler de vive voix ? Appelez-nous directement.</p>
              <Button asChild variant="outline" size="lg" className="w-full bg-transparent">
                <a href={`tel:${SITE_CONFIG.contact.phone}`}>{SITE_CONFIG.contact.phone}</a>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Nos Coordonnées</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Adresse</h3>
                  <p className="text-muted-foreground">
                    {SITE_CONFIG.contact.address}
                    <br />
                    Abidjan, Côte d'Ivoire
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Email</h3>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-2 rounded-full bg-primary/10 text-primary shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">Téléphone / Fax</h3>
                  <p className="text-muted-foreground">27 22 42 46 96</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
