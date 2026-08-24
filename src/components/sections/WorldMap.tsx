'use client'

import React, { useState } from 'react'

interface MapPoint {
  country: string
  code: string
  lat: number
  lng: number
  experts: number
  articles: number
  label: string
}

const MAP_POINTS: MapPoint[] = [
  { country: 'France', code: 'FR', lat: 46, lng: 2, experts: 4, articles: 12, label: '🇫🇷 France' },
  { country: 'Senegal', code: 'SN', lat: 15, lng: -14, experts: 3, articles: 8, label: '🇸🇳 Sénégal' },
  { country: 'Nigeria', code: 'NG', lat: 9, lng: 8, experts: 2, articles: 6, label: '🇳🇬 Nigeria' },
  { country: 'Japan', code: 'JP', lat: 37, lng: 138, experts: 2, articles: 5, label: '🇯🇵 Japon' },
  { country: 'USA', code: 'US', lat: 40, lng: -95, experts: 3, articles: 9, label: '🇺🇸 USA' },
  { country: 'Brazil', code: 'BR', lat: -10, lng: -55, experts: 2, articles: 7, label: '🇧🇷 Brésil' },
  { country: 'India', code: 'IN', lat: 20, lng: 78, experts: 2, articles: 6, label: '🇮🇳 Inde' },
  { country: 'Germany', code: 'DE', lat: 51, lng: 10, experts: 2, articles: 5, label: '🇩🇪 Allemagne' },
]

export function WorldMap() {
  const [hoveredPoint, setHoveredPoint] = useState<MapPoint | null>(null)

  // Convertir latitude/longitude en coordonnées SVG (projection simple)
  const projectPoint = (lat: number, lng: number) => {
    const width = 960
    const height = 500
    const x = ((lng + 180) / 360) * width
    const y = ((90 - lat) / 180) * height
    return { x, y }
  }

  return (
    <div className="w-full">
      <div className="bg-idialogos-blanc rounded-lg border-2 border-idialogos-border overflow-hidden">
        <svg
          viewBox="0 0 960 500"
          className="w-full h-auto"
          style={{ backgroundColor: '#e0f2f1' }}
        >
          {/* Grille simple */}
          <defs>
            <pattern
              id="grid"
              width="60"
              height="50"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 60 0 L 0 0 0 50"
                fill="none"
                stroke="#c8bfb0"
                strokeWidth="0.5"
                opacity="0.2"
              />
            </pattern>
          </defs>
          <rect width="960" height="500" fill="url(#grid)" />

          {/* Points pour chaque pays */}
          {MAP_POINTS.map((point) => {
            const { x, y } = projectPoint(point.lat, point.lng)
            const isHovered = hoveredPoint?.code === point.code

            return (
              <g
                key={point.code}
                onMouseEnter={() => setHoveredPoint(point)}
                onMouseLeave={() => setHoveredPoint(null)}
                className="cursor-pointer"
              >
                {/* Pulsing circle background */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 20 : 12}
                  fill="#E8221A"
                  opacity={isHovered ? 0.3 : 0.15}
                  className="transition-all"
                />

                {/* Main point */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 10 : 6}
                  fill="#E8221A"
                  className="transition-all"
                />

                {/* Tooltip on hover */}
                {isHovered && (
                  <>
                    <rect
                      x={x - 70}
                      y={y - 70}
                      width="140"
                      height="60"
                      fill="#1A1A1A"
                      rx="4"
                    />
                    <text
                      x={x}
                      y={y - 48}
                      textAnchor="middle"
                      className="font-bold"
                      fill="white"
                      fontSize="12"
                    >
                      {point.label}
                    </text>
                    <text
                      x={x}
                      y={y - 32}
                      textAnchor="middle"
                      fill="#9A9790"
                      fontSize="11"
                    >
                      {point.experts} experts
                    </text>
                    <text
                      x={x}
                      y={y - 18}
                      textAnchor="middle"
                      fill="#9A9790"
                      fontSize="11"
                    >
                      {point.articles} articles
                    </text>
                  </>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {/* Légende */}
      <div className="mt-6 p-4 bg-idialogos-beige rounded-lg">
        <p className="text-sm text-idialogos-gris mb-3">
          <strong>Légende :</strong> Chaque point représente un pays avec des experts et articles I-Dialogos.
          Survolez pour voir les détails.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MAP_POINTS.map((point) => (
            <div key={point.code} className="text-xs text-idialogos-gris">
              <span className="inline-block w-3 h-3 bg-idialogos-rouge rounded-full mr-2" />
              <strong>{point.label}</strong> : {point.experts} expert(s), {point.articles} article(s)
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
