import type { Metadata } from "next"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"

export const metadata: Metadata = {
  title: "Nos Œuvres - Metallo Construction",
  description: "Découvrez nos réalisations en ferronnerie, menuiserie aluminium et construction métallique.",
}

const projects = [
  {
    title: "Portail Design Moderne",
    category: "Ferronnerie",
    image: "/modern-black-metal-gate-design.jpg",
  },
  {
    title: "Rampe d'Escalier Artistique",
    category: "Ferronnerie d'Art",
    image: "/artistic-wrought-iron-staircase-railing.jpg",
  },
  {
    title: "Baies Vitrées Aluminium",
    category: "Menuiserie Alu",
    image: "/modern-aluminium-sliding-windows-house.jpg",
  },
  {
    title: "Grilles de Sécurité",
    category: "Sécurité",
    image: "/decorative-metal-security-grills-windows.jpg",
  },
  {
    title: "Charpente Métallique",
    category: "Construction",
    image: "/steel-structure-roof-construction.jpg",
  },
  {
    title: "Garde-corps Terrasse",
    category: "Aménagement",
    image: "/modern-metal-balcony-railing.jpg",
  },
]

export default function WorksPage() {
  return (
    <div className="container pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-primary">Nos Réalisations</h1>
        <p className="text-xl text-muted-foreground">
          Un aperçu de notre savoir-faire et de la qualité de nos ouvrages métalliques.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <Dialog key={index}>
            <DialogTrigger asChild>
              <Card
                className="group overflow-hidden border-muted bg-muted/20 hover:border-primary/50 transition-all duration-500 animate-in fade-in slide-in-from-bottom-4 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 text-center">
                      <span className="text-primary font-medium text-sm uppercase tracking-wider mb-2">
                        {project.category}
                      </span>
                      <h3 className="text-white font-bold text-xl">{project.title}</h3>
                      <p className="text-white/80 text-sm mt-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        Cliquez pour agrandir
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent className="max-w-5xl w-full p-0 overflow-hidden bg-transparent border-none shadow-none">
              <VisuallyHidden>
                <DialogTitle>{project.title}</DialogTitle>
                <DialogDescription>{project.category}</DialogDescription>
              </VisuallyHidden>
              <div className="relative w-full h-[80vh] rounded-lg overflow-hidden bg-black/50 backdrop-blur-sm">
                <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-contain" />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent text-white">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <p className="text-primary font-medium">{project.category}</p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  )
}
