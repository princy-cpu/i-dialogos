import Link from 'next/link'
import { CardIdialogos, CardContent, CardHeader, CardTitle } from '@/components/ui/CardIdialogos'
import { TagIdialogos } from '@/components/ui/TagIdialogos'
import { ButtonIdialogos } from '@/components/ui/ButtonIdialogos'

interface Article {
  id: string
  titre: string
  extrait: string
  slug: string
  categorie?: string
  typeContenu?: string
  datePublication?: string
  tempsLecture?: number
}

interface ArticleGridProps {
  articles: Article[]
  isLoading?: boolean
  isEmpty?: boolean
}

export function ArticleGrid({ articles, isLoading, isEmpty }: ArticleGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="bg-idialogos-beige rounded-lg h-96 animate-pulse" />
        ))}
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div className="text-center py-16">
        <p className="text-idialogos-gris text-lg mb-4">Aucun article trouvé</p>
        <Link href="/">
          <ButtonIdialogos variant="secondary">Retour à l'accueil</ButtonIdialogos>
        </Link>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {articles.map((article) => (
        <Link key={article.id} href={`/analyses/${article.slug}`}>
          <CardIdialogos className="h-full hover:shadow-lg transition-shadow cursor-pointer">
            <div className="h-48 bg-gradient-to-br from-idialogos-rouge to-idialogos-bleu" />
            <CardHeader>
              {article.categorie && (
                <TagIdialogos
                  color={
                    article.typeContenu === 'analyse'
                      ? 'rouge'
                      : article.typeContenu === 'chronique'
                        ? 'vert'
                        : 'bleu'
                  }
                  className="mb-3 w-fit"
                >
                  {article.typeContenu?.charAt(0).toUpperCase() + article.typeContenu?.slice(1) || 'Article'}
                </TagIdialogos>
              )}
              <CardTitle className="text-lg">{article.titre}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-idialogos-gris mb-4 line-clamp-2">
                {article.extrait}
              </p>
              <div className="flex justify-between text-xs text-idialogos-gris-clair">
                <span>{article.tempsLecture || 5} min</span>
                <span>{article.datePublication || 'Récent'}</span>
              </div>
            </CardContent>
          </CardIdialogos>
        </Link>
      ))}
    </div>
  )
}
