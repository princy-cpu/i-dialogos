import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import Image from 'next/image'
import Link from 'next/link'

interface HeroArticleProps {
  titre: string
  extrait: string
  auteur: string
  date: string
  slug: string
  image?: any
  categorie?: string
}

export function HeroArticle({
  titre,
  extrait,
  auteur,
  date,
  slug,
  image,
  categorie,
}: HeroArticleProps) {
  return (
    <section className="mb-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-idialogos-noir text-idialogos-blanc rounded-lg overflow-hidden">
        {/* Contenu gauche */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          {categorie && (
            <TagIdialogos color="rouge" className="mb-4 w-fit">
              {categorie}
            </TagIdialogos>
          )}

          <h1 className="font-playfair text-4xl md:text-5xl font-bold mb-4 leading-tight">
            {titre}
          </h1>

          <p className="font-source text-lg text-idialogos-gris-clair mb-6">
            {extrait}
          </p>

          <div className="flex gap-4 items-center text-sm text-idialogos-gris-clair mb-8">
            <span>Par {auteur}</span>
            <span>•</span>
            <span>{date}</span>
          </div>

          <Link href={`/analyses/${slug}`}>
            <ButtonIdialogos variant="primary" size="md">
              Lire l'analyse →
            </ButtonIdialogos>
          </Link>
        </div>

        {/* Image droite */}
        {image && (
          <div className="relative h-96 md:h-full">
            <Image
              src={image.url}
              alt={titre}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-idialogos-noir" />
          </div>
        )}
      </div>
    </section>
  )
}
