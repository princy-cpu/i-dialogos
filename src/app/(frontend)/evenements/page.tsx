import type { Metadata } from 'next'

import { CardIdialogos, CardContent, CardHeader } from '@/components/ui/CardIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Événements - I-Dialogos Think Tank',
  description:
    'Découvrez notre agenda d\'événements, forums et colloques géopolitiques.',
}

const DEMO_EVENTS = Array.from({ length: 9 }, (_, i) => ({
  id: `event-${i + 1}`,
  titre: `Événement ${i + 1} : Forum/Colloque I-Dialogos`,
  slug: `event-${i + 1}`,
  dateDebut: new Date(Date.now() + (i + 1) * 7 * 86400000),
  ville: ['Paris', 'Dakar', 'Montréal', 'Tokyo', 'Berlin', 'Lagos', 'São Paulo', 'Delhi', 'Sydney'][i % 9],
  type: ['forum', 'colloque', 'rencontre', 'webinaire', 'assemblee'][i % 5],
  intervenants: i + 1,
  statut: i < 3 ? 'annonce' : 'en-cours',
}))

export default function EvenementsPage() {
  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Hero header */}
      <section className="bg-idialogos-rouge text-idialogos-blanc py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-playfair text-5xl font-bold mb-4">Événements</h1>
          <p className="text-idialogos-blanc/80 text-lg max-w-2xl">
            Rejoignez-nous lors de nos forums, colloques et débats publics sur les enjeux
            géopolitiques mondiaux.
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
            {['Forum', 'Colloque', 'Webinaire', 'Rencontre'].map((type) => (
              <ButtonIdialogos key={type} variant="ghost" size="sm">
                {type}
              </ButtonIdialogos>
            ))}
          </div>
          <select className="px-4 py-2 border border-idialogos-border rounded text-idialogos-noir font-source">
            <option>À venir</option>
            <option>Passés</option>
            <option>En cours</option>
          </select>
        </div>

        {/* Events grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {DEMO_EVENTS.map((event) => (
            <Link key={event.id} href={`/evenements/${event.slug}`}>
              <CardIdialogos className="h-full hover:shadow-lg transition-shadow cursor-pointer flex flex-col">
                {/* Date badge */}
                <div className="bg-idialogos-rouge text-white p-4 text-center">
                  <div className="font-playfair text-2xl font-bold">
                    {event.dateDebut.getDate()}
                  </div>
                  <div className="text-sm font-source">
                    {event.dateDebut.toLocaleDateString('fr-FR', { month: 'short', year: '2-digit' })}
                  </div>
                </div>

                <CardContent className="pt-6 flex-1 flex flex-col">
                  {/* Type tag */}
                  <TagIdialogos
                    color={
                      event.type === 'forum'
                        ? 'rouge'
                        : event.type === 'webinaire'
                          ? 'vert'
                          : 'bleu'
                    }
                    className="mb-3 w-fit capitalize text-xs"
                  >
                    {event.type}
                  </TagIdialogos>

                  {/* Titre */}
                  <h3 className="font-playfair font-bold mb-3 flex-1">{event.titre}</h3>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm text-idialogos-gris mb-4">
                    <span>📍</span>
                    <span>{event.ville}</span>
                  </div>

                  {/* Intervenants */}
                  <div className="text-xs text-idialogos-gris-clair mb-4">
                    {event.intervenants} intervenant(s)
                  </div>

                  {/* Status */}
                  <TagIdialogos
                    color={event.statut === 'annonce' ? 'gris' : 'vert'}
                    className="w-fit capitalize text-xs mt-auto"
                  >
                    {event.statut === 'annonce' ? 'Annoncé' : 'En cours'}
                  </TagIdialogos>
                </CardContent>

                {/* CTA Button */}
                <div className="p-4 border-t border-idialogos-border">
                  <ButtonIdialogos variant="outline" size="sm" className="w-full">
                    En savoir plus
                  </ButtonIdialogos>
                </div>
              </CardIdialogos>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center gap-2">
          <ButtonIdialogos variant="outline" size="sm">
            ← Précédent
          </ButtonIdialogos>
          {[1, 2].map((page) => (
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
