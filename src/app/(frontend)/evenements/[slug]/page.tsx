import type { Metadata } from 'next'
import Link from 'next/link'

import { TagIdialogos } from '@/components/ui/TagIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { CardIdialogos, CardContent } from '@/components/ui/CardIdialogos'
import { AvatarIdialogos, AvatarImage, AvatarFallback } from '@/components/ui/AvatarIdialogos'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'

export const metadata: Metadata = {
  title: 'Événement - I-Dialogos Think Tank',
  description: 'Détails d\'un événement I-Dialogos: forum, colloque ou webinaire.',
}

interface PageProps {
  params: {
    slug: string
  }
}

export default async function EventPage({ params }: PageProps) {
  const { slug } = params

  // Données de démonstration
  const event = {
    titre: 'Forum I-Dialogos 2026 : Géopolitique et Dialogue Mondial',
    slug: 'forum-idialogos-2026',
    dateDebut: new Date('2026-10-15'),
    dateFin: new Date('2026-10-17'),
    ville: 'Paris',
    pays: 'FR',
    lieu: 'Sorbonne - Amphithéâtre Richelme',
    type: 'forum',
    description:
      'Un événement majeur réunissant experts, chercheurs et décideurs du monde entier pour explorer les enjeux géopolitiques contemporains.',
    lienInscription: 'https://exemple.com/inscription',
    intervenants: [
      { id: '1', nom: 'Dr. Princy Samba', affiliation: 'I-Dialogos' },
      { id: '2', nom: 'Prof. Sophie Martin', affiliation: 'Université de Paris' },
      { id: '3', nom: 'Dr. Ahmed Hassan', affiliation: 'Université du Caire' },
    ],
    programme: [
      {
        jour: 'Jour 1 - 15 octobre',
        sessions: [
          { heure: '09:00', titre: 'Cérémonie d\'ouverture', orateur: 'Dr. Princy Samba' },
          { heure: '10:30', titre: 'Table ronde : Géopolitique 2026', orateur: 'Multiples intervenants' },
          { heure: '14:00', titre: 'Atelier thématique : Francophonie', orateur: 'Prof. Sophie Martin' },
        ],
      },
      {
        jour: 'Jour 2 - 16 octobre',
        sessions: [
          { heure: '09:00', titre: 'Débat : Les défis du multilatéralisme', orateur: 'Multiples intervenants' },
          { heure: '14:00', titre: 'Présentation des travaux de recherche', orateur: 'Jeunes chercheurs' },
        ],
      },
    ],
    statut: 'annonce',
  }

  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Header */}
      <section className="bg-idialogos-rouge text-idialogos-blanc py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <TagIdialogos color="blanc" className="mb-4 capitalize">
            {event.type}
          </TagIdialogos>

          <h1 className="font-playfair text-5xl font-bold mb-6">{event.titre}</h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-idialogos-blanc/90">
            <div>
              <p className="text-sm opacity-80">Dates</p>
              <p className="font-source font-bold">
                {event.dateDebut.toLocaleDateString('fr-FR')} - {event.dateFin.toLocaleDateString('fr-FR')}
              </p>
            </div>
            <div>
              <p className="text-sm opacity-80">Lieu</p>
              <p className="font-source font-bold">
                {event.ville}, {event.pays}
              </p>
            </div>
            <div>
              <p className="text-sm opacity-80">Statut</p>
              <p className="font-source font-bold capitalize">{event.statut}</p>
            </div>
          </div>

          <div className="mt-8 flex gap-4">
            <ButtonIdialogos variant="primary">
              S'inscrire maintenant
            </ButtonIdialogos>
            <ButtonIdialogos variant="secondary">
              Partager l'événement
            </ButtonIdialogos>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Description */}
        <div className="mb-12 pb-12 border-b border-idialogos-border">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-6">
            À propos de cet événement
          </h2>
          <p className="font-source text-lg text-idialogos-gris leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Infos pratiques */}
        <div className="mb-12 pb-12 border-b border-idialogos-border">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-6">
            Informations pratiques
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <p className="font-source font-bold text-idialogos-noir mb-2">Lieu</p>
              <p className="text-idialogos-gris">{event.lieu}</p>
              <p className="text-idialogos-gris">{event.ville}, {event.pays}</p>
            </div>
            <div>
              <p className="font-source font-bold text-idialogos-noir mb-2">Dates</p>
              <p className="text-idialogos-gris">
                Du {event.dateDebut.toLocaleDateString('fr-FR')}
              </p>
              <p className="text-idialogos-gris">
                au {event.dateFin.toLocaleDateString('fr-FR')}
              </p>
            </div>
            <div>
              <p className="font-source font-bold text-idialogos-noir mb-2">Type d'événement</p>
              <p className="text-idialogos-gris capitalize">{event.type}</p>
            </div>
            <div>
              <p className="font-source font-bold text-idialogos-noir mb-2">Intervenants</p>
              <p className="text-idialogos-gris">{event.intervenants.length} experts</p>
            </div>
          </div>
        </div>

        {/* Intervenants */}
        <div className="mb-12 pb-12 border-b border-idialogos-border">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-8">
            Intervenants
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {event.intervenants.map((intervenant, i) => (
              <CardIdialogos key={intervenant.id}>
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <AvatarIdialogos size="md">
                      <AvatarImage src={`https://i.pravatar.cc/150?img=${i}`} />
                      <AvatarFallback>{intervenant.nom.charAt(0)}</AvatarFallback>
                    </AvatarIdialogos>
                    <div>
                      <p className="font-source font-bold">{intervenant.nom}</p>
                      <p className="text-sm text-idialogos-gris">{intervenant.affiliation}</p>
                    </div>
                  </div>
                </CardContent>
              </CardIdialogos>
            ))}
          </div>
        </div>

        {/* Programme */}
        <div className="mb-16">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-8">
            Programme
          </h2>
          {event.programme.map((jour, joursIndex) => (
            <div key={joursIndex} className="mb-8">
              <h3 className="font-source font-bold text-lg text-idialogos-rouge mb-4">
                {jour.jour}
              </h3>
              <div className="space-y-4 border-l-4 border-idialogos-bleu pl-6">
                {jour.sessions.map((session, sessionIndex) => (
                  <div key={sessionIndex}>
                    <p className="font-source font-bold text-idialogos-noir">
                      {session.heure} - {session.titre}
                    </p>
                    <p className="text-sm text-idialogos-gris">{session.orateur}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-idialogos-bleu text-idialogos-blanc rounded-lg p-8 text-center">
          <h3 className="font-playfair text-2xl font-bold mb-4">
            Intéressé par cet événement?
          </h3>
          <p className="text-idialogos-gris-clair mb-6">
            Inscrivez-vous maintenant pour confirmer votre participation.
          </p>
          <ButtonIdialogos variant="primary">
            S'inscrire maintenant
          </ButtonIdialogos>
        </div>
      </section>
    </main>
  )
}
