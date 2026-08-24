import type { CollectionConfig } from 'payload'
import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'couleur', 'parent', 'ordre'],
  },
  fields: [
    {
      name: 'nom',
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
            if (data?.slug === undefined && data?.nom) {
              data.slug = data.nom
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
      type: 'textarea',
    },
    {
      name: 'parent',
      type: 'relationship',
      relationTo: 'categories',
      admin: {
        description: 'Catégorie parente (pour hiérarchie)',
      },
    },
    {
      name: 'couleur',
      type: 'select',
      options: [
        { label: 'Rouge (Urgence)', value: 'rouge' },
        { label: 'Vert (Dialogue)', value: 'vert' },
        { label: 'Bleu (Profondeur)', value: 'bleu' },
      ],
      admin: {
        description: 'Couleur de signalétique I-Dialogos',
      },
    },
    {
      name: 'icone',
      type: 'text',
      admin: {
        description: 'Emoji ou nom icône',
      },
    },
    {
      name: 'ordre',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Ordre d\'affichage (0 = défaut)',
      },
    },
  ],
}
