import type { Metadata } from 'next'
import Link from 'next/link'

import { AvatarIdialogos, AvatarImage, AvatarFallback } from '@/components/ui/AvatarIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import { CardIdialogos, CardContent, CardHeader } from '@/components/ui/CardIdialogos'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'

export const metadata: Metadata = {
  title: 'Profil Expert - I-Dialogos Think Tank',
  description: 'Découvrez le profil complet d\'un expert du réseau I-Dialogos.',
}

interface PageProps {
  params: {
    slug: string
  }
}

export default async function ExpertPage({ params }: PageProps) {
  const { slug } = params

  // Données de démonstration
  const expert = {
    nom: 'Dr. Princy Samba',
    slug: 'princy-samba',
    pays: 'FR',
    continent: 'Europe',
    affiliation: 'I-Dialogos Think Tank',
    titrePoste: 'Directeur de Recherche - Géopolitique',
    biographie:
      'Docteur en relations internationales avec plus de 15 ans d\'expérience dans l\'analyse géopolitique. Ses travaux portent principalement sur les dynamiques de pouvoir en Afrique de l\'Ouest et la géopolitique du multilinguisme.',
    expertise: ['Géopolitique', 'Diplomatique', 'Francophonie', 'Afrique', 'Multilinguisme'],
    reseaux: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
    articles: 8,
    evenements: 3,
  }

  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Hero header */}
      <section className="bg-idialogos-bleu text-idialogos-blanc py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-8 items-start md:items-center">
            <AvatarIdialogos size="xl" className="flex-shrink-0">
              <AvatarImage src="https://i.pravatar.cc/150?img=1" />
              <AvatarFallback>PS</AvatarFallback>
            </AvatarIdialogos>

            <div className="flex-1">
              <h1 className="font-playfair text-4xl font-bold mb-2">{expert.nom}</h1>
              <p className="text-lg text-idialogos-gris-clair mb-4">{expert.titrePoste}</p>
              <p className="text-idialogos-gris-clair mb-4">{expert.affiliation}</p>
              <div className="flex gap-4">
                <ButtonIdialogos
                  variant="primary"
                  size="sm"
                  onClick={() => (window.location.href = expert.reseaux.twitter)}
                >
                  Twitter
                </ButtonIdialogos>
                <ButtonIdialogos
                  variant="primary"
                  size="sm"
                  onClick={() => (window.location.href = expert.reseaux.linkedin)}
                >
                  LinkedIn
                </ButtonIdialogos>
                <ButtonIdialogos variant="secondary" size="sm">
                  Contacter
                </ButtonIdialogos>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Biographie */}
        <div className="mb-16 pb-16 border-b border-idialogos-border">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-6">
            Biographie
          </h2>
          <p className="font-source text-lg text-idialogos-gris leading-relaxed">
            {expert.biographie}
          </p>
        </div>

        {/* Expertise */}
        <div className="mb-16 pb-16 border-b border-idialogos-border">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-6">
            Domaines d'expertise
          </h2>
          <div className="flex flex-wrap gap-3">
            {expert.expertise.map((tag) => (
              <TagIdialogos key={tag} color="vert">
                {tag}
              </TagIdialogos>
            ))}
          </div>
        </div>

        {/* Articles de l'expert */}
        <div className="mb-16 pb-16 border-b border-idialogos-border">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-playfair text-3xl font-bold text-idialogos-noir">
              Ses articles ({expert.articles})
            </h2>
            <Link href="/analyses">
              <ButtonIdialogos variant="secondary" size="sm">
                Voir tous
              </ButtonIdialogos>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <CardIdialogos key={i}>
                <div className="h-32 bg-idialogos-beige" />
                <CardHeader>
                  <TagIdialogos color="rouge" className="mb-2 w-fit text-xs">
                    Analyse
                  </TagIdialogos>
                  <p className="font-source font-bold text-sm">Article n°{i}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-idialogos-gris-clair">12 min • 20 août</p>
                </CardContent>
              </CardIdialogos>
            ))}
          </div>
        </div>

        {/* Événements */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-playfair text-3xl font-bold text-idialogos-noir">
              Événements ({expert.evenements})
            </h2>
            <Link href="/evenements">
              <ButtonIdialogos variant="secondary" size="sm">
                Voir tous
              </ButtonIdialogos>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3].map((i) => (
              <CardIdialogos key={i}>
                <div className="bg-idialogos-rouge text-white p-4 text-center">
                  <div className="font-playfair text-2xl font-bold">
                    {15 + i}
                  </div>
                  <div className="text-sm">Sep 2026</div>
                </div>
                <CardContent className="pt-4">
                  <p className="font-source font-bold text-sm mb-2">Événement n°{i}</p>
                  <p className="text-xs text-idialogos-gris">📍 Paris</p>
                </CardContent>
              </CardIdialogos>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-idialogos-noir text-idialogos-blanc py-12 mb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-2xl font-bold mb-4">
            Vous souhaiter collaborer avec {expert.nom}?
          </h2>
          <p className="text-idialogos-gris-clair mb-6">
            Contactez notre équipe pour organiser une intervention, une conférence ou une collaboration.
          </p>
          <ButtonIdialogos variant="primary">
            Nous contacter
          </ButtonIdialogos>
        </div>
      </section>
    </main>
  )
}
