import type { Metadata } from 'next'
import { Suspense } from 'react'

import { ArticleGrid } from '@/components/sections/ArticleGrid'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'

export const metadata: Metadata = {
  title: 'Chroniques - I-Dialogos Think Tank',
  description: 'Découvrez nos chroniques et réflexions régulières sur l\'actualité géopolitique.',
}

const DEMO_ARTICLES = Array.from({ length: 12 }, (_, i) => ({
  id: `chronique-${i + 1}`,
  titre: `Chronique ${i + 1} : Analyse de la semaine`,
  extrait: `Réflexions et commentaires sur les événements géopolitiques de la semaine.`,
  slug: `chronique-${i + 1}`,
  categorie: 'Chroniques',
  typeContenu: 'chronique',
  datePublication: new Date(Date.now() - i * 86400000).toLocaleDateString('fr-FR'),
  tempsLecture: 8 + i,
}))

export default function ChroniquesPage() {
  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Hero header */}
      <section className="bg-idialogos-vert text-idialogos-blanc py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-5xl font-bold mb-4">Chroniques & Notes</h1>
          <p className="text-idialogos-blanc/80 text-lg max-w-2xl">
            Nos chroniques régulières, notes de terrain et réflexions sur l'actualité
            géopolitique mondiale.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Filtres */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div className="flex gap-4 flex-wrap">
            <ButtonIdialogos variant="outline" size="sm">
              Tous
            </ButtonIdialogos>
            <ButtonIdialogos variant="ghost" size="sm">
              Chroniques régulières
            </ButtonIdialogos>
            <ButtonIdialogos variant="ghost" size="sm">
              Notes I-Dialogos
            </ButtonIdialogos>
            <ButtonIdialogos variant="ghost" size="sm">
              Tribunes
            </ButtonIdialogos>
          </div>
          <select className="px-4 py-2 border border-idialogos-border rounded text-idialogos-noir font-source">
            <option>Plus récent</option>
            <option>Plus ancien</option>
          </select>
        </div>

        {/* Articles grid */}
        <Suspense fallback={<div className="text-center py-8">Chargement...</div>}>
          <ArticleGrid articles={DEMO_ARTICLES} />
        </Suspense>

        {/* Pagination */}
        <div className="flex justify-center gap-2 mt-12">
          <ButtonIdialogos variant="outline" size="sm">
            ← Précédent
          </ButtonIdialogos>
          {[1, 2, 3].map((page) => (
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
