import type { CollectionConfig } from 'payload'

export const Tags: CollectionConfig<'tags'> = {
  slug: 'tags',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'type'],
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
      name: 'type',
      type: 'select',
      options: [
        { label: 'Géographique', value: 'geographique' },
        { label: 'Thématique', value: 'thematique' },
      ],
    },
    {
      name: 'description',
      type: 'textarea',
    },
  ],
}
