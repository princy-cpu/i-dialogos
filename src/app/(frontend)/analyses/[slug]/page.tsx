import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'

import { TagIdialogos } from '@/components/ui/TagIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { CardIdialogos, CardContent } from '@/components/ui/CardIdialogos'
import { AvatarIdialogos, AvatarImage, AvatarFallback } from '@/components/ui/AvatarIdialogos'
import { DividerIdialogos } from '@/components/ui/DividerIdialogos'
import { generateArticleSchema, getJsonLdScript } from '@/utilities/seo'
import { getServerSideURL } from '@/utilities/getURL'

export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const article = {
    titre: 'Géopolitique et dialogue international : le rôle des think tanks dans le monde contemporain',
    extrait:
      'Une analyse approfondie des enjeux géopolitiques contemporains et du rôle central des laboratoires d\'idées dans la construction d\'un monde plus dialogué.',
    slug: params.slug,
  }

  const baseUrl = getServerSideURL()
  const url = `${baseUrl}/analyses/${article.slug}`

  return {
    title: article.titre + ' - I-Dialogos Think Tank',
    description: article.extrait,
    openGraph: {
      title: article.titre,
      description: article.extrait,
      url,
      type: 'article',
      siteName: 'I-Dialogos Think Tank',
      images: [
        {
          url: `${baseUrl}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: article.titre,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.titre,
      description: article.extrait,
      images: [`${baseUrl}/og-image.jpg`],
    },
    alternates: {
      canonical: url,
    },
  }
}

interface PageProps {
  params: {
    slug: string
  }
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = params

  // Données de démonstration - À remplacer par des données Payload réelles
  const article = {
    titre: 'Géopolitique et dialogue international : le rôle des think tanks dans le monde contemporain',
    sousTitre: 'Une analyse approfondie des enjeux actuels',
    contenu: `
      <h2>Introduction</h2>
      <p>Le rôle des think tanks dans la géopolitique mondiale a considérablement évolué ces dernières années.
      Cette analyse explore comment ces institutions façonnent le débat public et influencent les décisions politiques.</p>

      <h2>Les enjeux contemporains</h2>
      <p>Face à une fragmentation croissante de l'ordre international, les think tanks jouent un rôle crucial
      en tant que catalyseurs du dialogue et producteurs de connaissance.</p>

      <h2>Perspectives futures</h2>
      <p>L'avenir des relations internationales dépendra largement de la capacité de ces institutions
      à adapter leurs approches aux défis du XXIe siècle.</p>
    `,
    categorie: 'Géopolitique',
    typeContenu: 'analyse',
    datePublication: '24 août 2026',
    tempsLecture: 12,
    auteurs: [
      {
        id: 'auteur-1',
        nom: 'Princy Samba',
        affiliation: 'I-Dialogos Think Tank',
        pays: 'FR',
        biographie: 'Expert en géopolitique et relations internationales',
      },
    ],
    tags: ['Géopolitique', 'Diplomatie', 'Think Tanks'],
  }

  return (
    <main className="min-h-screen bg-idialogos-creme">
      {/* Article header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Metadata */}
        <div className="mb-8">
          <TagIdialogos color="rouge" className="mb-4">
            {article.categorie}
          </TagIdialogos>

          <h1 className="font-playfair text-5xl font-bold text-idialogos-noir mb-4">
            {article.titre}
          </h1>

          {article.sousTitre && (
            <p className="text-xl text-idialogos-gris mb-6">
              {article.sousTitre}
            </p>
          )}

          {/* Author info */}
          <div className="flex flex-col md:flex-row md:items-center gap-4 py-6 border-y border-idialogos-border">
            <div className="flex items-center gap-4">
              <AvatarIdialogos size="md">
                <AvatarImage src="https://i.pravatar.cc/150?img=1" />
                <AvatarFallback>PS</AvatarFallback>
              </AvatarIdialogos>
              <div>
                <p className="font-source font-bold">{article.auteurs[0].nom}</p>
                <p className="text-sm text-idialogos-gris">{article.auteurs[0].affiliation}</p>
              </div>
            </div>

            <div className="md:ml-auto text-sm text-idialogos-gris-clair">
              <p>{article.datePublication}</p>
              <p>{article.tempsLecture} min de lecture</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12 font-source text-idialogos-noir">
          <h2 className="font-playfair text-3xl font-bold mt-8 mb-4">Introduction</h2>
          <p>
            Le rôle des think tanks dans la géopolitique mondiale a considérablement évolué ces
            dernières années. Cette analyse explore comment ces institutions façonnent le débat
            public et influencent les décisions politiques.
          </p>

          <h2 className="font-playfair text-3xl font-bold mt-8 mb-4">Les enjeux contemporains</h2>
          <p>
            Face à une fragmentation croissante de l'ordre international, les think tanks jouent
            un rôle crucial en tant que catalyseurs du dialogue et producteurs de connaissance.
            Les tensions géopolitiques actuelles démontrent l'importance croissante de ces
            institutions dans la formation du consensus international.
          </p>

          <blockquote className="border-l-4 border-idialogos-rouge pl-6 italic text-idialogos-gris my-8">
            "Les think tanks sont les nouveaux diplomates du XXIe siècle, œuvrant pour le dialogue
            là où les gouvernements restent silencieux."
          </blockquote>

          <h2 className="font-playfair text-3xl font-bold mt-8 mb-4">Perspectives futures</h2>
          <p>
            L'avenir des relations internationales dépendra largement de la capacité de ces
            institutions à adapter leurs approches aux défis du XXIe siècle. Les technologies
            numériques offrent de nouvelles opportunités pour élargir l'impact de la recherche
            géopolitique.
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-12 pb-12 border-b border-idialogos-border">
          {article.tags.map((tag) => (
            <Link key={tag} href={`/tag/${tag.toLowerCase()}`}>
              <TagIdialogos color="bleu" className="cursor-pointer hover:opacity-80">
                {tag}
              </TagIdialogos>
            </Link>
          ))}
        </div>

        {/* Share buttons */}
        <div className="flex gap-4 mb-16 items-center justify-between">
          <div>
            <p className="text-sm text-idialogos-gris-clair mb-2">Partager cet article</p>
            <div className="flex gap-3">
              <ButtonIdialogos variant="outline" size="sm">
                Twitter
              </ButtonIdialogos>
              <ButtonIdialogos variant="outline" size="sm">
                LinkedIn
              </ButtonIdialogos>
              <ButtonIdialogos variant="outline" size="sm">
                Copier le lien
              </ButtonIdialogos>
            </div>
          </div>
          <ButtonIdialogos variant="outline" size="sm">
            Imprimer
          </ButtonIdialogos>
        </div>

        {/* Author card */}
        <div className="bg-idialogos-beige rounded-lg p-8 mb-16">
          <div className="flex gap-6">
            <AvatarIdialogos size="lg">
              <AvatarImage src="https://i.pravatar.cc/150?img=1" />
              <AvatarFallback>PS</AvatarFallback>
            </AvatarIdialogos>
            <div className="flex-1">
              <h3 className="font-playfair font-bold text-lg mb-2">
                {article.auteurs[0].nom}
              </h3>
              <p className="text-sm text-idialogos-gris mb-2">
                {article.auteurs[0].affiliation}
              </p>
              <p className="text-sm text-idialogos-gris">
                {article.auteurs[0].biographie}
              </p>
            </div>
          </div>
        </div>

        {/* Related articles */}
        <div className="mb-16">
          <h2 className="font-playfair text-3xl font-bold mb-8">Articles liés</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <CardIdialogos key={i}>
                <div className="h-32 bg-idialogos-beige" />
                <CardContent className="pt-4">
                  <p className="font-source font-bold text-sm mb-2">
                    Article lié n°{i}
                  </p>
                  <p className="text-xs text-idialogos-gris">12 min • 20 août</p>
                </CardContent>
              </CardIdialogos>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-idialogos-noir text-idialogos-blanc rounded-lg p-8 text-center">
          <h3 className="font-playfair text-2xl font-bold mb-4">
            Découvrez d'autres analyses
          </h3>
          <Link href="/analyses">
            <ButtonIdialogos variant="primary">
              Explorer toutes les analyses
            </ButtonIdialogos>
          </Link>
        </div>
      </article>
    </main>
  )
}
