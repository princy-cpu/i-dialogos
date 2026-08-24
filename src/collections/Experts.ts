import type { CollectionConfig } from 'payload'

export const Experts: CollectionConfig<'experts'> = {
  slug: 'experts',
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: 'nom',
    defaultColumns: ['nom', 'continent', 'affiliation', 'visible', 'ordre'],
  },
  fields: [
    {
      name: 'nom',
      type: 'text',
      required: true,
    },
    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'pays',
      type: 'text',
      admin: {
        description: 'Code ISO 2 caractères (ex: US, FR)',
      },
    },
    {
      name: 'continent',
      type: 'select',
      options: [
        { label: 'Europe', value: 'europe' },
        { label: 'Afrique', value: 'afrique' },
        { label: 'Amériques', value: 'ameriques' },
        { label: 'Asie', value: 'asie' },
        { label: 'Moyen-Orient', value: 'moyen-orient' },
        { label: 'Océanie', value: 'oceanie' },
      ],
    },
    {
      name: 'specialite',
      type: 'text',
      admin: {
        description: 'Domaine de spécialité',
      },
    },
    {
      name: 'affiliation',
      type: 'text',
      admin: {
        description: 'Organisation ou université',
      },
    },
    {
      name: 'citation',
      type: 'textarea',
      admin: {
        description: 'Citation courte pour la section "Voix du monde"',
        rows: 3,
      },
    },
    {
      name: 'lienProfil',
      type: 'relationship',
      relationTo: 'auteurs',
      admin: {
        description: 'Lien vers le profil complet Auteur si disponible',
      },
    },
    {
      name: 'visible',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        description: 'Afficher dans la galerie d\'experts',
      },
    },
    {
      name: 'ordre',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Ordre d\'affichage dans la galerie (0 = défaut)',
      },
    },
  ],
}
