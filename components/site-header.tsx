"use client"

import Link from "next/link"
import Image from "next/image"
import { Menu, Phone, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { SITE_CONFIG } from "@/lib/constants"
import { useState } from "react"

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between mx-auto">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group z-50 relative">
          <div className="relative h-12 w-48 transition-transform group-hover:scale-105">
            <Image src="/logo.png" alt="Metallo Logo" fill className="object-contain object-left" priority />
          </div>
        </Link>

        {/* Desktop Navigation - Centered */}
        <nav className="hidden xl:flex items-center gap-8">
          {SITE_CONFIG.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary uppercase tracking-wider relative group"
            >
              {item.title}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4 z-50 relative">
          <Button asChild variant="ghost" className="text-muted-foreground hover:text-primary hover:bg-primary/10">
            <Link href={SITE_CONFIG.links.immobilier} target="_blank" rel="noopener noreferrer">
              <Home className="mr-2 h-4 w-4" />
              Immobilier
            </Link>
          </Button>
          <Button asChild className="rounded-full px-6 overflow-hidden relative">
            <Link href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`} target="_blank">
              <Phone className="mr-2 h-4 w-4 relative z-10" />
              <span className="relative z-10">Contact</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Navigation */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="xl:hidden">
            <Button variant="ghost" size="icon" className="hover:bg-primary/10">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="bg-background/95 backdrop-blur-xl border-l border-white/10 w-full sm:w-[400px]"
          >
            <div className="flex flex-col h-full justify-center items-center gap-8">
              <Link
                href="/"
                className="flex items-center gap-2 mb-8 relative h-16 w-56"
                onClick={() => setIsOpen(false)}
              >
                <Image src="/logo.png" alt="Metallo Logo" fill className="object-contain" />
              </Link>

              <nav className="flex flex-col items-center gap-6">
                {SITE_CONFIG.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-2xl font-light hover:text-primary transition-colors uppercase tracking-widest"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>

              <div className="flex flex-col gap-4 mt-8 w-full max-w-xs">
                <Button asChild variant="outline" className="w-full border-white/20 hover:bg-white/5 bg-transparent">
                  <Link href={SITE_CONFIG.links.immobilier} target="_blank" onClick={() => setIsOpen(false)}>
                    <Home className="mr-2 h-4 w-4" />
                    Immobilier
                  </Link>
                </Button>
                <Button asChild className="w-full rounded-full">
                  <Link
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsapp}`}
                    target="_blank"
                    onClick={() => setIsOpen(false)}
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
