import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'

export async function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto bg-idialogos-noir text-idialogos-creme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Logo et tagline */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center mb-4">
              <Logo />
            </Link>
            <p className="font-source text-sm text-idialogos-gris-clair">
              Peuples et citoyens du monde
            </p>
          </div>

          {/* Contenus */}
          <div>
            <h4 className="font-playfair text-lg font-bold mb-4 text-idialogos-blanc">
              Contenus
            </h4>
            <nav className="flex flex-col gap-3">
              <Link href="/analyses" className="text-sm hover:text-idialogos-rouge transition-colors">
                Analyses
              </Link>
              <Link href="/chroniques" className="text-sm hover:text-idialogos-rouge transition-colors">
                Chroniques
              </Link>
              <Link href="/nos-travaux" className="text-sm hover:text-idialogos-rouge transition-colors">
                Nos Travaux
              </Link>
              <Link href="/evenements" className="text-sm hover:text-idialogos-rouge transition-colors">
                Événements
              </Link>
            </nav>
          </div>

          {/* Réseau */}
          <div>
            <h4 className="font-playfair text-lg font-bold mb-4 text-idialogos-blanc">Réseau</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/experts" className="text-sm hover:text-idialogos-rouge transition-colors">
                Nos Experts
              </Link>
              <Link href="/a-propos" className="text-sm hover:text-idialogos-rouge transition-colors">
                À Propos
              </Link>
              <Link href="/contact" className="text-sm hover:text-idialogos-rouge transition-colors">
                Contact
              </Link>
              <Link href="/infolettre" className="text-sm hover:text-idialogos-rouge transition-colors">
                InfoLettre
              </Link>
            </nav>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-playfair text-lg font-bold mb-4 text-idialogos-blanc">Légal</h4>
            <nav className="flex flex-col gap-3">
              <Link href="/mentions-legales" className="text-sm hover:text-idialogos-rouge transition-colors">
                Mentions Légales
              </Link>
              <Link href="/politique-confidentialite" className="text-sm hover:text-idialogos-rouge transition-colors">
                Politique de Confidentialité
              </Link>
              <Link href="/conditions-utilisation" className="text-sm hover:text-idialogos-rouge transition-colors">
                Conditions d'Utilisation
              </Link>
            </nav>
          </div>
        </div>

        {/* Divider */}
        <DividerIdialogos variant="thin" color="border" className="my-8" />

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-idialogos-gris-clair">
          <p>
            © {currentYear} I-Dialogos Think Tank. Tous droits réservés.
          </p>

          {/* Social links */}
          <div className="flex gap-6">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-idialogos-rouge transition-colors"
              aria-label="Twitter"
            >
              𝕏
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-idialogos-rouge transition-colors"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-idialogos-rouge transition-colors"
              aria-label="YouTube"
            >
              ▶
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-idialogos-rouge transition-colors"
              aria-label="Instagram"
            >
              📷
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
