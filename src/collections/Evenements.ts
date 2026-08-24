import type { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

export const Evenements: CollectionConfig<'evenements'> = {
  slug: 'evenements',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'titre',
    defaultColumns: ['titre', 'ville', 'dateDebut', 'type', 'statut'],
  },
  fields: [
    {
      name: 'titre',
      type: 'text',
      required: true,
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
      name: 'description',
      type: 'richText',
      editor: lexicalEditor(),
    },
    {
      name: 'lieu',
      type: 'text',
      admin: {
        description: 'Nom du lieu (ex: Salle des colloques)',
      },
    },
    {
      name: 'ville',
      type: 'text',
      required: true,
    },
    {
      name: 'pays',
      type: 'text',
      admin: {
        description: 'Code ISO 2 caractères',
      },
    },
    {
      name: 'dateDebut',
      type: 'date',
      required: true,
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'dateFin',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Forum', value: 'forum' },
        { label: 'Colloque', value: 'colloque' },
        { label: 'Rencontre', value: 'rencontre' },
        { label: 'Assemblée', value: 'assemblee' },
        { label: 'Webinaire', value: 'webinaire' },
      ],
      required: true,
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'lienInscription',
      type: 'text',
      admin: {
        description: 'URL d\'inscription (Eventbrite, etc.)',
      },
    },
    {
      name: 'intervenants',
      type: 'relationship',
      relationTo: 'auteurs',
      hasMany: true,
    },
    {
      name: 'statut',
      type: 'select',
      options: [
        { label: 'Annonce', value: 'annonce' },
        { label: 'En cours', value: 'en-cours' },
        { label: 'Passé', value: 'passe' },
      ],
      defaultValue: 'annonce',
    },
    {
      name: 'compteRendu',
      type: 'richText',
      editor: lexicalEditor(),
      admin: {
        description: 'Résumé/compte-rendu après l\'événement',
      },
    },
  ],
}
