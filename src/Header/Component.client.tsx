'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import type { Header } from '@/payload-types'

import { Logo } from '@/components/Logo/Logo'
import { HeaderNav } from './Nav'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface HeaderClientProps {
  data: Header
}

const LANGUAGES = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
]

export const HeaderClient: React.FC<HeaderClientProps> = ({ data }) => {
  const [theme, setTheme] = useState<string | null>(null)
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()
  const router = useRouter()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Détecter la langue actuelle du pathname
  const currentLocale = pathname?.split('/')[1] || 'fr'
  const isLocale = ['fr', 'en', 'es', 'ar'].includes(currentLocale)
  const locale = isLocale ? currentLocale : 'fr'

  useEffect(() => {
    setHeaderTheme(null)
  }, [pathname, setHeaderTheme])

  useEffect(() => {
    if (headerTheme && headerTheme !== theme) setTheme(headerTheme)
  }, [headerTheme, theme])

  const handleLanguageChange = (newLocale: string) => {
    let newPath = pathname || '/'

    // Remplacer la locale dans le pathname
    if (isLocale) {
      newPath = pathname?.replace(`/${locale}`, `/${newLocale}`) || `/${newLocale}`
    } else {
      newPath = `/${newLocale}${pathname === '/' ? '' : pathname}`
    }

    router.push(newPath)
  }

  return (
    <header
      className="sticky top-0 z-50 bg-idialogos-creme border-b border-idialogos-border"
      {...(theme ? { 'data-theme': theme } : {})}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Logo loading="eager" priority="high" className="h-8 w-auto" />
          </Link>

          {/* Navigation desktop */}
          <nav className="hidden md:flex items-center gap-8">
            <HeaderNav data={data} />
          </nav>

          {/* Actions droite */}
          <div className="flex items-center gap-4">
            {/* Sélecteur de langue */}
            <Select value={locale} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-24 h-10 border-idialogos-border text-idialogos-noir">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    <span className="flex items-center gap-2">
                      {lang.flag} {lang.code.toUpperCase()}
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Bouton Rejoindre */}
            <ButtonIdialogos
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
            >
              Rejoindre
            </ButtonIdialogos>

            {/* Menu mobile */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-idialogos-noir hover:bg-idialogos-beige rounded"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 border-t border-idialogos-border">
            <HeaderNav data={data} mobile />
          </nav>
        )}
      </div>
    </header>
  )
}
