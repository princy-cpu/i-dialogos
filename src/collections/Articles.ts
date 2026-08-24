import type { CollectionConfig } from 'payload'
import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { authenticated } from '../access/authenticated'
import { authenticatedOrPublished } from '../access/authenticatedOrPublished'

export const Articles: CollectionConfig<'articles'> = {
  slug: 'articles',
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    titre: true,
    slug: true,
    categorie: true,
    auteurs: true,
    meta: {
      description: true,
      image: true,
    },
  },
  admin: {
    useAsTitle: 'titre',
    defaultColumns: ['titre', 'slug', 'categorie', 'typeContenu', 'langue', 'datePublication'],
  },
  fields: [
    {
      name: 'titre',
      type: 'text',
      required: true,
    },
    {
      name: 'sousTitre',
      type: 'text',
    },
    {
      name: 'slug',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          ({ data }) => {
            if (data?.slug === undefined && data?.titre) {
              data.slug = data.titre
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^\w-]/g, '')
            }
          },
        ],
      },
    },
    {
      name: 'extrait',
      type: 'textarea',
      maxLength: 160,
      admin: {
        description: 'Texte court pour les cartes et SEO (max 160 caractères)',
      },
    },
    {
      name: 'contenu',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
          BlocksFeature({ blocks: [] }),
          FixedToolbarFeature(),
          InlineToolbarFeature(),
          HorizontalRuleFeature(),
        ],
      }),
      required: true,
    },
    {
      name: 'imageUne',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'auteurs',
      type: 'relationship',
      relationTo: 'auteurs',
      hasMany: true,
      required: true,
    },
    {
      name: 'categorie',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
    {
      name: 'typeContenu',
      type: 'select',
      options: [
        { label: 'Analyse', value: 'analyse' },
        { label: 'Chronique', value: 'chronique' },
        { label: 'Note', value: 'note' },
        { label: 'Tribune', value: 'tribune' },
        { label: 'Entretien', value: 'entretien' },
        { label: 'InfoLettre', value: 'infolettre' },
      ],
      required: true,
    },
    {
      name: 'langue',
      type: 'select',
      options: [
        { label: 'Français', value: 'fr' },
        { label: 'English', value: 'en' },
        { label: 'Español', value: 'es' },
        { label: 'العربية', value: 'ar' },
      ],
      defaultValue: 'fr',
    },
    {
      name: 'traductions',
      type: 'relationship',
      relationTo: 'articles',
      hasMany: true,
      admin: {
        description: 'Articles dans les autres langues',
      },
    },
    {
      name: 'datePublication',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'tempsLecture',
      type: 'number',
      admin: {
        description: 'Estimé en minutes (calculé automatiquement)',
      },
    },
    {
      name: 'statut',
      type: 'select',
      options: [
        { label: 'Brouillon', value: 'brouillon' },
        { label: 'Publié', value: 'publie' },
        { label: 'Archivé', value: 'archive' },
      ],
      defaultValue: 'brouillon',
    },
    {
      name: 'featured',
      type: 'checkbox',
      admin: {
        description: 'Article mis en avant sur la page d\'accueil',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'SEO',
          fields: [
            {
              name: 'meta',
              type: 'group',
              fields: [
                {
                  name: 'metaTitle',
                  type: 'text',
                  admin: {
                    description: 'Titre pour les résultats de recherche',
                  },
                },
                {
                  name: 'metaDescription',
                  type: 'textarea',
                  maxLength: 160,
                },
                {
                  name: 'ogImage',
                  type: 'upload',
                  relationTo: 'media',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'vues',
      type: 'number',
      defaultValue: 0,
      admin: {
        readOnly: true,
      },
    },
  ],
}
