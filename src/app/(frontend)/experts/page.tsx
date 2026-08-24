import type { Metadata } from 'next'

import { AvatarIdialogos, AvatarImage, AvatarFallback } from '@/components/ui/AvatarIdialogos'
import { CardIdialogos, CardContent } from '@/components/ui/CardIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Nos Experts - I-Dialogos Think Tank',
  description:
    'Découvrez le réseau international d\'experts du think tank I-Dialogos.',
}

const DEMO_EXPERTS = Array.from({ length: 12 }, (_, i) => ({
  id: `expert-${i + 1}`,
  nom: `Expert ${String.fromCharCode(65 + (i % 26))}${i + 1}`,
  slug: `expert-${i + 1}`,
  pays: ['FR', 'US', 'JP', 'DE', 'BR', 'NG', 'IN', 'AU', 'CA', 'MX', 'ZA', 'KR'][i % 12],
  continent: ['Europe', 'Amérique', 'Asie', 'Afrique', 'Amérique', 'Afrique', 'Asie', 'Océanie', 'Amérique', 'Amérique', 'Afrique', 'Asie'][i % 12],
  specialite: 'Géopolitique & Relations Internationales',
  affiliation: `Université ${i + 1}`,
  expertise: ['Géopolitique', 'Diplomatie', 'Développement'],
}))

export default function ExpertsPage() {
  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Hero header */}
      <section className="bg-idialogos-bleu text-idialogos-blanc py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-5xl font-bold mb-4">Nos Experts</h1>
          <p className="text-idialogos-blanc/80 text-lg max-w-2xl">
            Un réseau international d'experts, chercheurs et penseurs engagés dans l'analyse
            géopolitique et la promotion du dialogue.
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
            {['Europe', 'Afrique', 'Asie', 'Amérique', 'Océanie'].map((continent) => (
              <ButtonIdialogos key={continent} variant="ghost" size="sm">
                {continent}
              </ButtonIdialogos>
            ))}
          </div>
          <input
            type="search"
            placeholder="Rechercher un expert..."
            className="px-4 py-2 border border-idialogos-border rounded text-idialogos-noir font-source"
          />
        </div>

        {/* Experts grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          {DEMO_EXPERTS.map((expert) => (
            <Link key={expert.id} href={`/experts/${expert.slug}`}>
              <CardIdialogos className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardContent className="pt-6">
                  {/* Avatar */}
                  <div className="flex flex-col items-center mb-4">
                    <AvatarIdialogos size="lg" className="mb-4">
                      <AvatarImage src={`https://i.pravatar.cc/150?img=${expert.id}`} />
                      <AvatarFallback>{expert.nom.charAt(0)}</AvatarFallback>
                    </AvatarIdialogos>

                    {/* Info */}
                    <h3 className="font-playfair font-bold text-center mb-1">{expert.nom}</h3>
                    <p className="text-sm text-idialogos-gris text-center mb-2">
                      {expert.affiliation}
                    </p>
                    <div className="text-2xl mb-3">{expert.pays}</div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 justify-center mb-4">
                      {expert.expertise.slice(0, 2).map((tag) => (
                        <TagIdialogos key={tag} color="vert" className="text-xs">
                          {tag}
                        </TagIdialogos>
                      ))}
                    </div>

                    {/* Spécialité */}
                    <p className="text-xs text-idialogos-gris-clair text-center">
                      {expert.specialite}
                    </p>
                  </div>
                </CardContent>
              </CardIdialogos>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2">
          <ButtonIdialogos variant="outline" size="sm">
            ← Précédent
          </ButtonIdialogos>
          {[1, 2, 3, 4].map((page) => (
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
