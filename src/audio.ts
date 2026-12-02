// Audio : fait parler le téléphone en japonais avec la synthèse vocale
// du navigateur (Web Speech API). Gratuit, et ça marche hors ligne si la
// voix japonaise est installée sur le téléphone.

import { useEffect, useState } from 'react'

const synthese =
  typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null

// Cherche une voix japonaise parmi celles du téléphone.
// (Certains Android écrivent « ja_JP » au lieu de « ja-JP ».)
function trouverVoixJaponaise(): SpeechSynthesisVoice | undefined {
  if (!synthese) return undefined
  const japonaises = synthese
    .getVoices()
    .filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'))
  // On préfère une voix installée sur le téléphone (marche hors ligne)
  return japonaises.find((v) => v.localService) ?? japonaises[0]
}

// Liste des voix japonaises disponibles (pour le diagnostic)
export function voixJaponaises(): SpeechSynthesisVoice[] {
  if (!synthese) return []
  return synthese.getVoices().filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith('ja'))
}

export function nombreDeVoix(): number {
  return synthese ? synthese.getVoices().length : 0
}

type OptionsParler = {
  lent?: boolean
  surDebut?: () => void // appelé quand le son démarre vraiment
  surErreur?: (code: string) => void // appelé si le navigateur signale une erreur
}

// Prononce un texte japonais. « lent » = vitesse réduite pour bien entendre.
export function parler(texte: string, options: OptionsParler = {}) {
  if (!synthese) {
    options.surErreur?.('non-supportee')
    return
  }
  synthese.cancel() // coupe le son précédent s'il n'est pas fini
  const phrase = new SpeechSynthesisUtterance(texte)
  phrase.lang = 'ja-JP'
  const voix = trouverVoixJaponaise()
  if (voix) phrase.voice = voix
  phrase.rate = options.lent ? 0.55 : 0.85
  phrase.onstart = () => options.surDebut?.()
  phrase.onerror = (e) => options.surErreur?.(e.error)
  synthese.speak(phrase)
}

export type EtatVoix = 'chargement' | 'ok' | 'absente' | 'non-supportee'

// « Hook » React : indique si une voix japonaise est disponible.
// Les voix se chargent parfois avec un peu de retard : on attend jusqu'à 2 secondes.
export function useVoixJaponaise(): EtatVoix {
  const [etat, setEtat] = useState<EtatVoix>(() => {
    if (!synthese) return 'non-supportee'
    return trouverVoixJaponaise() ? 'ok' : 'chargement'
  })

  useEffect(() => {
    if (!synthese || etat !== 'chargement') return
    const verifier = () => {
      if (trouverVoixJaponaise()) setEtat('ok')
    }
    synthese.addEventListener('voiceschanged', verifier)
    const delai = setTimeout(() => setEtat(trouverVoixJaponaise() ? 'ok' : 'absente'), 2000)
    return () => {
      synthese.removeEventListener('voiceschanged', verifier)
      clearTimeout(delai)
    }
  }, [etat])

  return etat
}
