import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "À Propos - Metallo Construction",
  description: "Découvrez Metallo Construction, votre expert en ferronnerie et menuiserie aluminium à Abidjan.",
}

export default function AboutPage() {
  return (
    <div className="container pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">À Propos de Metallo</h1>
          <div className="prose prose-lg text-muted-foreground">
            <p>
              Située à Abidjan, dans le quartier des 2 Plateaux 7ème Tranche Angré,
              <strong> Metallo Construction</strong> est une entreprise de référence dans le domaine de la ferronnerie
              et de la construction métallique moderne.
            </p>
            <p>
              Forts de notre expertise et de notre savoir-faire, nous accompagnons les particuliers et les
              professionnels dans la réalisation de leurs projets, en garantissant des ouvrages durables, esthétiques et
              sécurisés.
            </p>
            <p>
              Notre engagement est de fournir des solutions sur mesure qui allient la robustesse du métal à l'élégance
              du design contemporain. Que ce soit pour la sécurisation de votre domicile ou l'embellissement de votre
              espace, Metallo est votre partenaire de confiance.
            </p>
          </div>
          <div className="pt-4">
            <Button asChild>
              <Link href="/contact">
                Contactez-nous <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="relative aspect-square md:aspect-[4/3] bg-muted rounded-lg overflow-hidden border shadow-lg">
          {/* Placeholder for an image of the workshop or a finished project */}
          <div className="absolute inset-0 flex items-center justify-center bg-secondary text-muted-foreground">
            <span className="text-lg font-medium">Atelier Metallo</span>
          </div>
        </div>
      </div>
    </div>
  )
}
