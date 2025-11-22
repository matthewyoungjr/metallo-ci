import type { Metadata } from "next"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"
import { SERVICES_DATA } from "@/lib/constants"
import Image from "next/image"

export const metadata: Metadata = {
  title: "Nos Services - Metallo Construction",
  description:
    "Découvrez nos services : portails, antivols, grilles extensibles, rideaux métalliques et menuiserie aluminium.",
}

export default function ServicesPage() {
  return (
    <div className="container pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary text-balance">Nos Services</h1>
        <p className="text-xl text-muted-foreground text-pretty">
          Une gamme complète de prestations pour répondre à tous vos besoins en construction métallique et sécurité.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_DATA.map((service, index) => (
          <Link href={`/services/${service.slug}`} key={service.slug} className="group block h-full">
            <Card
              className="h-full border-muted bg-card/50 hover:bg-card hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-4 duration-700 overflow-hidden flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-48 w-full overflow-hidden bg-muted">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-60" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors flex items-center justify-between">
                  {service.title}
                  <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription className="text-base line-clamp-3">{service.shortDescription}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
