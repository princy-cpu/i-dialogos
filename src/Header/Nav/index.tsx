'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SearchIcon } from 'lucide-react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'

interface HeaderNavProps {
  data: HeaderType
  mobile?: boolean
}

const NAV_ITEMS = [
  { href: '/analyses', label: 'Analyses', icon: '📊' },
  { href: '/chroniques', label: 'Chroniques', icon: '✍️' },
  { href: '/nos-travaux', label: 'Nos Travaux', icon: '🔍' },
  { href: '/evenements', label: 'Événements', icon: '📅' },
  { href: '/a-propos', label: 'À Propos', icon: '💡' },
]

export const HeaderNav: React.FC<HeaderNavProps> = ({ data, mobile = false }) => {
  const pathname = usePathname()
  const navItems = data?.navItems || []

  const isActive = (href: string) => {
    // Extraire le chemin sans la locale
    const cleanPath = pathname?.replace(/^\/[a-z]{2}/, '') || '/'
    return cleanPath === href || cleanPath.startsWith(href + '/')
  }

  return (
    <>
      <nav
        className={
          mobile
            ? 'flex flex-col gap-4 py-4'
            : 'flex gap-8 items-center'
        }
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`font-source text-sm font-medium transition-colors flex items-center gap-2 ${
              isActive(item.href)
                ? 'text-idialogos-rouge border-b-2 border-idialogos-rouge pb-1'
                : 'text-idialogos-noir hover:text-idialogos-bleu'
            } ${mobile ? 'text-base' : ''}`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}

        {/* Lien de recherche */}
        {!mobile && (
          <Link
            href="/search"
            className="text-idialogos-noir hover:text-idialogos-bleu transition-colors"
            aria-label="Rechercher"
          >
            <SearchIcon className="w-5 h-5" />
          </Link>
        )}

        {/* Liens CMS personnalisés (optionnel) */}
        {navItems.length > 0 && (
          <div className={mobile ? 'flex flex-col gap-2' : 'flex gap-3 items-center'}>
            {navItems.map(({ link }, i) => (
              <CMSLink key={i} {...link} appearance="link" />
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
