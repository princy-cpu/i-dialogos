import type { Metadata } from 'next'
import Link from 'next/link'

import { CardIdialogos, CardContent, CardHeader, CardTitle } from '@/components/ui/CardIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'
import { HeroArticle } from '@/components/sections/HeroArticle'

export const metadata: Metadata = {
  title: 'I-Dialogos Think Tank',
  description: 'Laboratoire d\'idées géopolitique francophone. Peuples et citoyens du monde.',
  openGraph: {
    title: 'I-Dialogos Think Tank',
    description: 'Laboratoire d\'idées géopolitique francophone',
    type: 'website',
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Section 1: Hero Article Vedette */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <HeroArticle
          titre="Géopolitique et dialogue international : le rôle des think tanks"
          extrait="Analyse des enjeux géopolitiques contemporains et du rôle central des laboratoires d'idées dans la construction d'un monde plus dialogué."
          auteur="Princy Samba"
          date="24 août 2026"
          slug="geopolitique-dialogue-international"
          categorie="Analyse"
        />
      </section>

      {/* Section 2: Ticker Actualités */}
      <section className="bg-idialogos-rouge text-white py-4 mb-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="font-playfair font-bold text-lg uppercase">EN CE MOMENT</span>
            <div className="flex-1 overflow-x-auto whitespace-nowrap">
              <div className="inline-flex gap-8 animate-scroll">
                <span className="text-sm">📰 Nouvelles tensions diplomatiques en Asie du Sud-Est</span>
                <span className="text-sm">🌍 Forum I-Dialogos 2026 confirmé en octobre</span>
                <span className="text-sm">✍️ Nouvelle publication : "Francophonie et multilatéralisme"</span>
                <span className="text-sm">📊 Débat public : démocratie et technologie</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Grille Dernières Analyses */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="mb-8">
          <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-2">
            Dernières Analyses
          </h2>
          <p className="text-idialogos-gris">Explorez nos dernières publications</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {[1, 2, 3].map((item) => (
            <CardIdialogos key={item}>
              <div className="h-48 bg-idialogos-beige" />
              <CardHeader>
                <TagIdialogos color={item === 1 ? 'rouge' : item === 2 ? 'vert' : 'bleu'} className="mb-3">
                  Catégorie
                </TagIdialogos>
                <CardTitle>Article d'analyse n°{item}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-idialogos-gris mb-4">
                  Contenu préliminaire. Une analyse complète sur les enjeux géopolitiques actuels.
                </p>
                <p className="text-xs text-idialogos-gris-clair">15 min de lecture • 20 août</p>
              </CardContent>
            </CardIdialogos>
          ))}
        </div>

        <div className="text-center">
          <Link href="/analyses">
            <ButtonIdialogos variant="secondary">
              Voir toutes les analyses →
            </ButtonIdialogos>
          </Link>
        </div>
      </section>

      <DividerIdialogos variant="medium" color="noir" className="mb-16" />

      {/* Section 4: Bandeau Catégories */}
      <section className="bg-idialogos-noir text-idialogos-blanc py-12 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-playfair text-2xl font-bold mb-8">Explorer par thème</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {['Analyses', 'Chroniques', 'Nos Travaux', 'Événements', 'Actualité'].map((category) => (
              <Link key={category} href={`/categorie/${category.toLowerCase()}`}>
                <button className="w-full p-4 border-2 border-idialogos-blanc text-idialogos-blanc hover:bg-idialogos-rouge hover:border-idialogos-rouge transition-all rounded font-source font-medium">
                  {category}
                </button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Voix du Monde */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-2">
          Voix du Monde
        </h2>
        <p className="text-idialogos-gris mb-8">Perspectives d'experts du monde entier</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {[
            { continent: 'Afrique', name: 'Dr. Kofi', flag: '🇬🇭' },
            { continent: 'Asie', name: 'Priya', flag: '🇮🇳' },
            { continent: 'Europe', name: 'Prof. Martin', flag: '🇫🇷' },
          ].map((expert) => (
            <CardIdialogos key={expert.continent}>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-4xl">{expert.flag}</div>
                  <div>
                    <p className="font-playfair font-bold">{expert.name}</p>
                    <p className="text-sm text-idialogos-gris">{expert.continent}</p>
                  </div>
                </div>
                <p className="italic text-idialogos-gris">
                  "Une citation inspirante sur les enjeux géopolitiques actuels..."
                </p>
              </CardContent>
            </CardIdialogos>
          ))}
        </div>

        <div className="text-center">
          <Link href="/experts">
            <ButtonIdialogos variant="secondary">
              Voir tous nos experts →
            </ButtonIdialogos>
          </Link>
        </div>
      </section>

      <DividerIdialogos variant="medium" color="noir" className="mb-16" />

      {/* Section 6: Carte Mondiale (Placeholder) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-8">
          Présence Mondiale
        </h2>
        <div className="h-96 bg-idialogos-beige rounded-lg border-2 border-idialogos-border flex items-center justify-center">
          <p className="text-idialogos-gris">
            Carte interactive des experts et articles (à implémenter)
          </p>
        </div>
      </section>

      {/* Section 7: Agenda Événements */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-2">
          Prochains Événements
        </h2>
        <p className="text-idialogos-gris mb-8">Rejoignez-nous</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {[
            { date: '15 sep', title: 'Forum I-Dialogos 2026', city: 'Paris' },
            { date: '22 sep', title: 'Colloque Francophonie', city: 'Dakar' },
            { date: '10 oct', title: 'Débat public', city: 'Montréal' },
          ].map((event) => (
            <CardIdialogos key={event.title}>
              <CardHeader>
                <div className="text-3xl font-playfair font-bold text-idialogos-rouge">
                  {event.date}
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-source font-bold mb-2">{event.title}</p>
                <p className="text-sm text-idialogos-gris mb-4">📍 {event.city}</p>
                <ButtonIdialogos variant="outline" size="sm" className="w-full">
                  En savoir plus
                </ButtonIdialogos>
              </CardContent>
            </CardIdialogos>
          ))}
        </div>

        <div className="text-center">
          <Link href="/evenements">
            <ButtonIdialogos variant="secondary">
              Voir tous les événements →
            </ButtonIdialogos>
          </Link>
        </div>
      </section>

      <DividerIdialogos variant="medium" color="noir" className="mb-16" />

      {/* Section 8: Dossiers Nos Travaux */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <h2 className="font-playfair text-3xl font-bold text-idialogos-noir mb-2">
          Nos Travaux
        </h2>
        <p className="text-idialogos-gris mb-8">Dossiers thématiques en cours</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {[
            { title: 'Francophonie & Avenir', articles: 12 },
            { title: 'Démocratie & Territoires', articles: 8 },
            { title: 'Santé & Politiques Sociales', articles: 15 },
          ].map((dossier) => (
            <CardIdialogos key={dossier.title}>
              <div className="h-40 bg-gradient-to-br from-idialogos-rouge to-idialogos-bleu" />
              <CardContent className="pt-4">
                <p className="font-playfair font-bold text-lg mb-2">{dossier.title}</p>
                <p className="text-sm text-idialogos-gris mb-4">
                  {dossier.articles} articles
                </p>
                <TagIdialogos color="vert" className="text-xs">
                  EN COURS
                </TagIdialogos>
              </CardContent>
            </CardIdialogos>
          ))}
        </div>
      </section>

      {/* Section 9: Newsletter */}
      <section className="bg-idialogos-bleu text-idialogos-blanc py-16 mb-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-playfair text-3xl font-bold mb-4">InfoLettre I-Dialogos</h2>
          <p className="text-idialogos-gris-clair mb-8">
            Chaque mois : analyses, chroniques et agenda du réseau. Restez connecté aux enjeux
            géopolitiques mondiaux.
          </p>
          <div className="flex gap-2 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded text-idialogos-noir font-source"
            />
            <ButtonIdialogos variant="primary">S'abonner</ButtonIdialogos>
          </div>
        </div>
      </section>
    </main>
  )
}
