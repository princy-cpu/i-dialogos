'use client'

import React, { useEffect, useState } from 'react'
import { AvatarIdialogos, AvatarImage, AvatarFallback } from '@/components/ui/AvatarIdialogos'
import { CardIdialogos, CardContent } from '@/components/ui/CardIdialogos'

interface Voice {
  id: string
  nom: string
  pays: string
  flag: string
  affiliation: string
  citation: string
  continent: string
}

const VOICES: Voice[] = [
  {
    id: '1',
    nom: 'Dr. Kofi Annan',
    pays: 'Ghana',
    flag: '🇬🇭',
    affiliation: 'African Institute',
    citation:
      'Le dialogue interculturel est la clé pour résoudre les conflits géopolitiques du XXIe siècle.',
    continent: 'Afrique',
  },
  {
    id: '2',
    nom: 'Priya Sharma',
    pays: 'India',
    flag: '🇮🇳',
    affiliation: 'Delhi University',
    citation:
      'La Francophonie offre une opportunité unique de créer des ponts entre les nations.',
    continent: 'Asie',
  },
  {
    id: '3',
    nom: 'Prof. Sophie Martin',
    pays: 'France',
    flag: '🇫🇷',
    affiliation: 'Sorbonne',
    citation:
      'Les think tanks independants sont essentiels pour maintenir la démocratie mondiale.',
    continent: 'Europe',
  },
  {
    id: '4',
    nom: 'Carlos Rodriguez',
    pays: 'Brazil',
    flag: '🇧🇷',
    affiliation: 'São Paulo Institute',
    citation:
      'La multipolarité du monde moderne exige une nouvelle forme de diplomatie collaborative.',
    continent: 'Amérique',
  },
  {
    id: '5',
    nom: 'Dr. Yuki Tanaka',
    pays: 'Japan',
    flag: '🇯🇵',
    affiliation: 'Tokyo University',
    citation:
      'Les technologies numériques transforment la manière dont nous pensons la géopolitique.',
    continent: 'Asie',
  },
]

export function VoicesOfTheWorld() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(true)

  useEffect(() => {
    if (!isAutoPlay) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % VOICES.length)
    }, 6000)

    return () => clearInterval(interval)
  }, [isAutoPlay])

  const getVisibleVoices = () => {
    const visibleIndices = []
    for (let i = 0; i < 3; i++) {
      visibleIndices.push((currentIndex + i) % VOICES.length)
    }
    return visibleIndices.map((idx) => VOICES[idx])
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {getVisibleVoices().map((voice) => (
          <CardIdialogos
            key={voice.id}
            className="relative overflow-hidden"
            onMouseEnter={() => setIsAutoPlay(false)}
            onMouseLeave={() => setIsAutoPlay(true)}
          >
            {/* Flag background */}
            <div className="h-24 bg-gradient-to-br from-idialogos-rouge to-idialogos-bleu flex items-center justify-center text-5xl">
              {voice.flag}
            </div>

            <CardContent className="pt-6">
              {/* Avatar */}
              <div className="flex justify-center mb-4">
                <AvatarIdialogos size="lg">
                  <AvatarImage
                    src={`https://i.pravatar.cc/150?img=${voice.id}`}
                  />
                  <AvatarFallback>{voice.nom.charAt(0)}</AvatarFallback>
                </AvatarIdialogos>
              </div>

              {/* Citation */}
              <p className="font-playfair italic text-center text-idialogos-noir mb-4">
                "{voice.citation}"
              </p>

              {/* Info */}
              <div className="text-center border-t border-idialogos-border pt-4">
                <p className="font-source font-bold text-sm text-idialogos-noir">
                  {voice.nom}
                </p>
                <p className="text-xs text-idialogos-gris">{voice.affiliation}</p>
                <p className="text-xs text-idialogos-gris-clair">{voice.pays}</p>
              </div>
            </CardContent>
          </CardIdialogos>
        ))}
      </div>

      {/* Contrôles */}
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={() => setCurrentIndex((prev) => (prev - 1 + VOICES.length) % VOICES.length)}
          className="px-4 py-2 border border-idialogos-border text-idialogos-noir hover:bg-idialogos-beige rounded transition-colors"
        >
          ← Précédent
        </button>

        <div className="flex gap-2">
          {VOICES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setCurrentIndex(idx)
                setIsAutoPlay(false)
              }}
              className={`w-3 h-3 rounded-full transition-colors ${
                idx === currentIndex
                  ? 'bg-idialogos-rouge'
                  : 'bg-idialogos-border hover:bg-idialogos-gris'
              }`}
              aria-label={`Go to voice ${idx + 1}`}
            />
          ))}
        </div>

        <button
          onClick={() => setCurrentIndex((prev) => (prev + 1) % VOICES.length)}
          className="px-4 py-2 border border-idialogos-border text-idialogos-noir hover:bg-idialogos-beige rounded transition-colors"
        >
          Suivant →
        </button>
      </div>

      {/* Auto-play indicator */}
      <div className="text-center mt-4">
        <p className="text-xs text-idialogos-gris-clair">
          {isAutoPlay ? '▶ Rotation automatique' : '⏸ En pause (survolez pour reprendre)'}
        </p>
      </div>
    </div>
  )
}
