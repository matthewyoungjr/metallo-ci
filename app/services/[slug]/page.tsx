import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { SERVICES_DATA } from "@/lib/constants"

interface ServicePageProps {
  params: {
    slug: string
  }
}

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.slug,
  }))
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = SERVICES_DATA.find((s) => s.slug === params.slug)

  if (!service) {
    notFound()
  }

  return (
    <div className="container pt-24 pb-12 md:pt-32 md:pb-20">
      <Button asChild variant="ghost" className="mb-8 hover:bg-primary/10 hover:text-primary">
        <Link href="/services" className="flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" />
          Retour aux services
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-in fade-in slide-in-from-left-8 duration-700">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-primary">{service.title}</h1>
          <div className="h-1 w-20 bg-primary rounded-full" />
          <p className="text-xl text-muted-foreground leading-relaxed">{service.fullDescription}</p>

          <div className="pt-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">Pourquoi nous choisir ?</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Matériaux de haute qualité</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Fabrication sur mesure</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <CheckCircle2 className="h-5 w-5 text-primary" />
                <span>Installation professionnelle</span>
              </li>
            </ul>
          </div>

          <div className="pt-8">
            <Button asChild size="lg" className="rounded-full px-8">
              <Link href="/contact">Demander un devis pour ce service</Link>
            </Button>
          </div>
        </div>

        <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
          <Image
            src={service.image || "/placeholder.svg"}
            alt={service.title}
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      </div>
    </div>
  )
}
