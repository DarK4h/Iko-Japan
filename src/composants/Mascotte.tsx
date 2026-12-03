// La mascotte d'Ikō Japan : le maneki-neko (chat porte-bonheur) de l'icône de l'appli,
// sans son fond jaune. Dessiné ici (et pas chargé depuis un fichier) : il s'affiche tout
// de suite, même hors ligne. Même dessin que public/icone.svg.

import { useId } from 'react'

export default function Mascotte({
  taille = 64,
  className,
}: {
  taille?: number
  className?: string
}) {
  const idTete = `tete-${useId().replace(/:/g, '')}`
  return (
    <svg
      className={className}
      width={taille}
      height={taille}
      viewBox="72 82 368 350"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={idTete}>
          <ellipse cx="256" cy="278" rx="150" ry="122" />
        </clipPath>
      </defs>
      <g transform="translate(256 262) scale(0.9) translate(-256 -262)">
        <g stroke="#2B2420" strokeWidth="11" strokeLinejoin="round" strokeLinecap="round">
          {/* Patte levée, oreilles, tête */}
          <ellipse cx="104" cy="206" rx="46" ry="52" fill="#FFFFFF" />
          <path d="M148 214 L166 92 L252 162 Z" fill="#FFFFFF" />
          <path d="M364 214 L346 92 L260 162 Z" fill="#E8913A" />
          <ellipse cx="256" cy="278" rx="150" ry="122" fill="#FFFFFF" />
        </g>
        <path d="M174 190 L183 128 L226 164 Z" fill="#F7A1B0" />
        <path d="M338 190 L329 128 L286 164 Z" fill="#F7A1B0" />
        <ellipse cx="104" cy="216" rx="17" ry="14" fill="#F7A1B0" />
        <circle cx="84" cy="188" r="7.5" fill="#F7A1B0" />
        <circle cx="104" cy="180" r="7.5" fill="#F7A1B0" />
        <circle cx="124" cy="188" r="7.5" fill="#F7A1B0" />
        {/* Taches de chat tricolore */}
        <g clipPath={`url(#${idTete})`}>
          <circle cx="362" cy="182" r="82" fill="#E8913A" />
          <circle cx="150" cy="196" r="42" fill="#3B3330" />
        </g>
        <ellipse
          cx="256"
          cy="278"
          rx="150"
          ry="122"
          fill="none"
          stroke="#2B2420"
          strokeWidth="11"
        />
        {/* Visage */}
        <g fill="none" stroke="#2B2420" strokeLinecap="round" strokeLinejoin="round">
          <path d="M186 274 Q208 248 230 274" strokeWidth="13" />
          <path d="M282 274 Q304 248 326 274" strokeWidth="13" />
          <path d="M230 326 Q243 340 256 324 Q269 340 282 326" strokeWidth="9" />
          <path d="M150 298 L98 288 M152 318 L100 326" strokeWidth="7" />
          <path d="M362 298 L414 288 M360 318 L412 326" strokeWidth="7" />
        </g>
        <ellipse cx="178" cy="308" rx="22" ry="12" fill="#F7A1B0" />
        <ellipse cx="334" cy="308" rx="22" ry="12" fill="#F7A1B0" />
        <path
          d="M242 300 Q256 294 270 300 L256 314 Z"
          fill="#F28A9A"
          stroke="#2B2420"
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Collier rouge et grelot doré */}
        <path
          d="M156 376 Q256 424 356 376"
          fill="none"
          stroke="#D7263D"
          strokeWidth="28"
          strokeLinecap="round"
        />
        <circle cx="256" cy="414" r="28" fill="#FFD54A" stroke="#2B2420" strokeWidth="9" />
        <path d="M238 412 L274 412" stroke="#2B2420" strokeWidth="7" strokeLinecap="round" />
        <circle cx="256" cy="426" r="6" fill="#2B2420" />
        <circle cx="246" cy="402" r="5" fill="#FFF3C2" />
      </g>
    </svg>
  )
}
