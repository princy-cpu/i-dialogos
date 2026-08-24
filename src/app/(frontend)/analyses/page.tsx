import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ArticleGrid } from '@/components/sections/ArticleGrid'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'

export const metadata: Metadata = {
  title: 'Analyses - I-Dialogos Think Tank',
  description:
    'Explorez nos analyses approfondies sur les enjeux géopolitiques contemporains.',
}

// Données de démonstration - À remplacer par des données Payload réelles
const DEMO_ARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: `article-${i + 1}`,
  titre: `Analyse ${i + 1} : Titre de l'article géopolitique`,
  extrait: `Une analyse complète sur les enjeux géopolitiques actuels et leur impact sur l'ordre mondial.`,
  slug: `analyse-${i + 1}`,
  categorie: ['Géopolitique', 'Démocratie', 'Francophonie'][i % 3],
  typeContenu: 'analyse',
  datePublication: new Date(Date.now() - i * 86400000).toLocaleDateString('fr-FR'),
  tempsLecture: 12 + i,
}))

export default function AnalysesPage() {
  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Hero header */}
      <section className="bg-idialogos-noir text-idialogos-blanc py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-5xl font-bold mb-4">Analyses</h1>
          <p className="text-idialogos-gris-clair text-lg max-w-2xl">
            Explorez nos analyses approfondies sur les enjeux géopolitiques, les dynamiques
            internationales et les questions de gouvernance.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filtres et tri (placeholder) */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div className="flex gap-4 flex-wrap">
            <ButtonIdialogos variant="outline" size="sm">
              Tous
            </ButtonIdialogos>
            <ButtonIdialogos variant="ghost" size="sm">
              Géopolitique
            </ButtonIdialogos>
            <ButtonIdialogos variant="ghost" size="sm">
              Démocratie
            </ButtonIdialogos>
            <ButtonIdialogos variant="ghost" size="sm">
              Francophonie
            </ButtonIdialogos>
          </div>
          <select className="px-4 py-2 border border-idialogos-border rounded text-idialogos-noir font-source">
            <option>Plus récent</option>
            <option>Plus ancien</option>
            <option>A-Z</option>
          </select>
        </div>

        {/* Articles grid */}
        <Suspense fallback={<div className="text-center py-8">Chargement...</div>}>
          <ArticleGrid articles={DEMO_ARTICLES} />
        </Suspense>

        {/* Pagination placeholder */}
        <div className="flex justify-center gap-2 mt-12">
          <ButtonIdialogos variant="outline" size="sm">
            ← Précédent
          </ButtonIdialogos>
          {[1, 2, 3, 4, 5].map((page) => (
            <ButtonIdialogos
              key={page}
              variant={page === 1 ? 'primary' : 'outline'}
              size="sm"
            >
              {page}
            </ButtonIdialogos>
          ))}
          <ButtonIdialogos variant="outline" size="sm">
            Suivant →
          </ButtonIdialogos>
        </div>
      </section>
    </main>
  )
}
