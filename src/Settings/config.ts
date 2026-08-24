import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'nomSite',
      type: 'text',
      defaultValue: 'I-Dialogos Think Tank',
      required: true,
    },
    {
      name: 'tagline',
      type: 'text',
      defaultValue: 'Peuples et citoyens du monde',
      admin: {
        description: 'Sous-titre du site',
      },
    },
    {
      name: 'emailContact',
      type: 'email',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Réseaux sociaux',
          fields: [
            {
              name: 'reseaux',
              type: 'group',
              fields: [
                {
                  name: 'twitter',
                  type: 'text',
                  admin: {
                    description: 'URL du profil Twitter/X',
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
                  name: 'youtube',
                  type: 'text',
                  admin: {
                    description: 'URL de la chaîne YouTube',
                  },
                },
                {
                  name: 'instagram',
                  type: 'text',
                  admin: {
                    description: 'URL du profil Instagram',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Newsletter',
          fields: [
            {
              name: 'newsletter',
              type: 'group',
              fields: [
                {
                  name: 'titre',
                  type: 'text',
                  defaultValue: 'InfoLettre I-Dialogos',
                },
                {
                  name: 'description',
                  type: 'textarea',
                  defaultValue: 'Chaque mois : analyses, chroniques et agenda du réseau.',
                },
                {
                  name: 'urlFormulaire',
                  type: 'text',
                  admin: {
                    description: 'URL du formulaire d\'inscription (Brevo, Mailchimp, etc.)',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Analytics & Suivi',
          fields: [
            {
              name: 'googleAnalytics',
              type: 'text',
              admin: {
                description: 'ID Google Analytics (ex: G-XXXXXXXXXX)',
              },
            },
          ],
        },
      ],
    },
  ],
}
