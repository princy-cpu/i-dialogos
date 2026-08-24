import type { CollectionConfig } from 'payload'

export const Auteurs: CollectionConfig<'auteurs'> = {
  slug: 'auteurs',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'pays', 'affiliation', 'actif'],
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
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'biographie',
      type: 'richText',
    },
    {
      name: 'titrePoste',
      type: 'text',
      admin: {
        description: 'Ex: Professeur de géopolitique',
      },
    },
    {
      name: 'affiliation',
      type: 'text',
      admin: {
        description: 'Ex: Columbia University',
      },
    },
    {
      name: 'pays',
      type: 'text',
      admin: {
        description: 'Code ISO 2 caractères (ex: US, FR)',
      },
    },
    {
      name: 'drapeau',
      type: 'text',
      admin: {
        description: 'Emoji drapeau ou code pays',
      },
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'twitter',
      type: 'text',
      admin: {
        description: 'Nom d\'utilisateur Twitter (sans @)',
      },
    },
    {
      name: 'linkedin',
      type: 'text',
      admin: {
        description: 'URL du profil LinkedIn',
      },
    },
    {
      name: 'expertise',
      type: 'array',
      fields: [
        {
          name: 'domain',
          type: 'text',
        },
      ],
      admin: {
        description: 'Domaines d\'expertise (tags libres)',
      },
    },
    {
      name: 'actif',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
