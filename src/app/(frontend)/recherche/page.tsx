'use client'

import React, { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

import { CardIdialogos, CardContent, CardHeader } from '@/components/ui/CardIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'

// Données de démonstration (à remplacer par l'API Payload réelle)
const DEMO_SEARCH_DATA = [
  {
    id: '1',
    type: 'article',
    titre: 'Géopolitique et dialogue international',
    extrait:
      'Une analyse approfondis sur le rôle des think tanks dans les relations internationales.',
    slug: 'geopolitique-dialogue',
    categorie: 'Géopolitique',
  },
  {
    id: '2',
    type: 'article',
    titre: 'Francophonie : un outil de diplomatie',
    extrait:
      'Comment la Francophonie façonne les relations entre nations et cultures.',
    slug: 'francophonie-diplomatie',
    categorie: 'Francophonie',
  },
  {
    id: '3',
    type: 'expert',
    titre: 'Dr. Princy Samba',
    extrait: 'Expert en géopolitique et relations internationales. Afrique de l\'Ouest.',
    slug: 'princy-samba',
    categorie: 'Expert',
  },
  {
    id: '4',
    type: 'article',
    titre: 'La multipolarité du monde moderne',
    extrait: 'Comment la distribution du pouvoir global transforme la géopolitique.',
    slug: 'multipolarite-monde',
    categorie: 'Analyse',
  },
  {
    id: '5',
    type: 'article',
    titre: 'Démocratie et gouvernance mondiale',
    extrait:
      'Les défis de la gouvernance démocratique dans un monde interconnecté.',
    slug: 'democratie-gouvernance',
    categorie: 'Démocratie',
  },
  {
    id: '6',
    type: 'event',
    titre: 'Forum I-Dialogos 2026',
    extrait: 'Réunion internationale d\'experts sur les enjeux géopolitiques.',
    slug: 'forum-idialogos-2026',
    categorie: 'Événement',
  },
]

interface SearchResult {
  id: string
  type: string
  titre: string
  extrait: string
  slug: string
  categorie: string
  relevance: number
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)

  // Fonction de recherche simple
  const performSearch = useMemo(() => {
    return (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([])
        return
      }

      setIsSearching(true)

      // Simulation d'une recherche avec délai
      setTimeout(() => {
        const queryLower = searchQuery.toLowerCase()
        const filtered = DEMO_SEARCH_DATA.filter((item) => {
          const titre = item.titre.toLowerCase()
          const extrait = item.extrait.toLowerCase()
          const categorie = item.categorie.toLowerCase()

          // Calculer la pertinence
          let relevance = 0
          if (titre.includes(queryLower)) relevance += 3
          if (extrait.includes(queryLower)) relevance += 2
          if (categorie.includes(queryLower)) relevance += 1

          return relevance > 0
        }).map((item) => {
          const queryLower = searchQuery.toLowerCase()
          let relevance = 0
          if (item.titre.toLowerCase().includes(queryLower)) relevance += 3
          if (item.extrait.toLowerCase().includes(queryLower)) relevance += 2
          if (item.categorie.toLowerCase().includes(queryLower)) relevance += 1

          return { ...item, relevance }
        })

        // Trier par pertinence
        filtered.sort((a, b) => b.relevance - a.relevance)
        setResults(filtered)
        setIsSearching(false)
      }, 300)
    }
  }, [])

  useEffect(() => {
    if (query) {
      performSearch(query)
    }
  }, [query, performSearch])

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Mis à jour automatique via useEffect
  }

  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Search header */}
      <section className="bg-idialogos-noir text-idialogos-blanc py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-5xl font-bold mb-6">Recherche</h1>

          {/* Search form */}
          <form onSubmit={handleSearch} className="relative">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un article, un auteur, un sujet..."
              className="w-full px-6 py-4 rounded-lg text-idialogos-noir font-source text-lg"
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-idialogos-noir hover:text-idialogos-rouge transition-colors"
            >
              🔍
            </button>
          </form>

          {query && (
            <p className="text-idialogos-gris-clair mt-4">
              {results.length > 0
                ? `${results.length} résultat${results.length > 1 ? 's' : ''} pour "${query}"`
                : `Aucun résultat pour "${query}"`}
            </p>
          )}
        </div>
      </section>

      {/* Results */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {isSearching && (
          <div className="text-center py-8">
            <p className="text-idialogos-gris animate-pulse">
              Recherche en cours...
            </p>
          </div>
        )}

        {!isSearching && query && results.length === 0 && (
          <div className="text-center py-16">
            <p className="text-idialogos-gris text-lg mb-8">
              Aucun résultat trouvé pour "{query}"
            </p>
            <p className="text-idialogos-gris-clair mb-8">
              Essayez une autre recherche ou explorez nos contenus
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/analyses">
                <ButtonIdialogos variant="secondary">Analyses</ButtonIdialogos>
              </Link>
              <Link href="/experts">
                <ButtonIdialogos variant="secondary">Experts</ButtonIdialogos>
              </Link>
              <Link href="/evenements">
                <ButtonIdialogos variant="secondary">Événements</ButtonIdialogos>
              </Link>
            </div>
          </div>
        )}

        {!isSearching && results.length > 0 && (
          <div className="space-y-6">
            {results.map((result) => (
              <Link
                key={result.id}
                href={
                  result.type === 'article'
                    ? `/analyses/${result.slug}`
                    : result.type === 'expert'
                      ? `/experts/${result.slug}`
                      : `/evenements/${result.slug}`
                }
              >
                <CardIdialogos className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <TagIdialogos
                            color={
                              result.type === 'article'
                                ? 'rouge'
                                : result.type === 'expert'
                                  ? 'vert'
                                  : 'bleu'
                            }
                            className="text-xs capitalize"
                          >
                            {result.type === 'expert' ? 'Expert' : result.type === 'event' ? 'Événement' : result.categorie}
                          </TagIdialogos>
                        </div>

                        <h3 className="font-playfair font-bold text-xl text-idialogos-noir mb-2">
                          {result.titre}
                        </h3>

                        <p className="text-idialogos-gris text-sm">
                          {result.extrait}
                        </p>
                      </div>

                      {/* Relevance indicator */}
                      <div className="ml-4 text-right flex-shrink-0">
                        <div className="inline-block">
                          <div className="text-xs text-idialogos-gris-clair mb-2">
                            Pertinence
                          </div>
                          <div className="flex gap-1">
                            {[1, 2, 3].map((i) => (
                              <div
                                key={i}
                                className={`w-2 h-6 rounded-sm ${
                                  i <= Math.ceil(result.relevance / 1.5)
                                    ? 'bg-idialogos-rouge'
                                    : 'bg-idialogos-border'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </CardIdialogos>
              </Link>
            ))}
          </div>
        )}

        {!query && (
          <div className="text-center py-16">
            <p className="text-idialogos-gris text-lg mb-8">
              Entrez un terme de recherche pour commencer
            </p>
            <p className="text-idialogos-gris-clair mb-8">
              Vous pouvez rechercher des articles, des experts, des événements ou des thèmes.
            </p>
          </div>
        )}
      </section>
    </main>
  )
}
