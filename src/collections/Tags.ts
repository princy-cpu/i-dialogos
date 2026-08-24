import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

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
    ...slugField('nom'),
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
