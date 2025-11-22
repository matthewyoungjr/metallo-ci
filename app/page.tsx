import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown, Building2 } from "lucide-react"
import { SERVICES_DATA } from "@/lib/constants"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section - Centered & Immersive */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
        {/* Hero Background Image with Overlay for better visual impact */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-background.jpg"
            alt="Métallurgie et Construction"
            fill
            className="object-cover opacity-40"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
        </div>

        {/* Abstract Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />

          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px]" />
        </div>

        <div className="container relative z-10 flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto px-4">
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <div className="flex items-center justify-center gap-2 text-primary mb-4">
              <h2 className="text-sm md:text-base font-medium tracking-[0.2em] uppercase">Excellence en Métallurgie</h2>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-foreground leading-[0.9]">
              L'Art du <span className="text-primary relative inline-block">Métal</span>
              <br />& de la Construction
            </h1>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Transformez vos espaces avec notre expertise en ferronnerie d'art et menuiserie aluminium. Précision,
            durabilité et design moderne.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Button asChild size="lg" className="rounded-full px-8 text-lg h-14 hover:scale-105 transition-transform">
              <Link href="/services">Découvrir nos services</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-8 text-lg h-14 border-primary/20 hover:bg-primary/5 hover:scale-105 transition-transform bg-transparent"
            >
              <Link href="/contact">Nous contacter</Link>
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground">
          <ChevronDown className="h-8 w-8 opacity-50" />
        </div>
      </section>

      {/* New Section: Ferronnerie & Vitrerie Showcase */}
      <section className="py-24 bg-muted/30 relative overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Ferronnerie */}
            <div className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-lg">
              <Image
                src="/blacksmith-metal-work.jpg"
                alt="Ferronnerie d'Art"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-3xl font-bold text-white mb-2">Ferronnerie</h3>
                <p className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  Créations uniques et robustes pour sécuriser et embellir votre espace.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                >
                  <Link href="/services/ferronnerie-art">En savoir plus</Link>
                </Button>
              </div>
            </div>

            {/* Vitrerie */}
            <div className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-lg">
              <Image
                src="/modern-glass-facade.jpg"
                alt="Vitrerie Moderne"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-3xl font-bold text-white mb-2">Vitrerie</h3>
                <p className="text-gray-200 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                  Solutions de vitrage élégantes et performantes pour tous vos projets.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                >
                  <Link href="/services/vitrerie">En savoir plus</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview - Modern Grid */}
      <section className="py-32 bg-background relative">
        <div className="container">
          <div className="flex flex-col items-center text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Nos Expertises</h2>
            <div className="h-1 w-20 bg-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {SERVICES_DATA.slice(0, 3).map((service, index) => (
              <Link href={`/services/${service.slug}`} key={service.slug} className="group">
                <div className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 h-full flex flex-col shadow-sm hover:shadow-md">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                  <div className="relative z-10 flex flex-col items-center text-center space-y-6 flex-grow">
                    <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                      <Image
                        src={service.image || "/placeholder.svg"}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.shortDescription}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-20 text-center">
            <Button asChild variant="link" className="text-primary text-lg hover:text-primary/80">
              <Link href="/services" className="flex items-center gap-2">
                Voir tous nos services <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Real Estate CTA Section */}
      <section className="py-24 relative overflow-hidden bg-secondary">
        <div className="absolute inset-0 bg-[url('/luxury-modern-house.png')] bg-cover bg-center opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/85 to-background/50" />

        <div className="container relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="space-y-6 max-w-2xl">
              <div className="flex items-center gap-2 text-primary">
                <Building2 className="h-6 w-6" />
                <span className="text-sm font-bold tracking-widest uppercase">Immobilier</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Vous avez envie de louer ou acheter une maison ou un bien immobilier ?
              </h2>
              <p className="text-xl text-muted-foreground">
                Découvrez notre sélection exclusive de biens immobiliers à Abidjan.
              </p>
            </div>

            <div className="flex-shrink-0">
              <Button
                asChild
                size="lg"
                className="rounded-full px-10 h-16 text-lg bg-foreground text-background border-2 border-primary hover:bg-foreground/90 hover:scale-105 transition-transform shadow-lg"
              >
                <a href="https://immo-abidjan.ci" target="_blank" rel="noopener noreferrer">
                  Visiter immo-abidjan.ci
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main CTA Section */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="container relative z-10 text-center space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight max-w-4xl mx-auto">
            Donnons vie à vos projets métalliques
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            De la conception à la pose, notre expertise en ferronnerie garantit solidité, sécurité et esthétique pour
            tous vos ouvrages.
          </p>
          <Button asChild size="lg" className="rounded-full px-10 h-14 text-lg hover:scale-105 transition-transform">
            <Link href="/contact">Demander un devis gratuit</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
