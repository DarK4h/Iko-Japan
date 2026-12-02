// Diagnostic du son : montre quelles voix le navigateur propose et teste
// la lecture. Sert à comprendre pourquoi on n'entend rien.

import { useState } from 'react'
import { nombreDeVoix, parler, voixJaponaises } from '../audio'

type Resultat = { type: 'attente' | 'ok' | 'erreur' | 'rien'; texte: string } | null

// Détecte grossièrement l'appareil et le navigateur, pour afficher le bon tuto
function detecterAppareil() {
  const ua = navigator.userAgent
  const iphone = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  const android = /Android/.test(ua)
  const windows = /Windows/.test(ua)
  const navigateur = /Edg\//.test(ua)
    ? 'Edge'
    : /Firefox\//.test(ua)
      ? 'Firefox'
      : /OPR\//.test(ua)
        ? 'Opera'
        : /Chrome\//.test(ua)
          ? 'Chrome'
          : /Safari\//.test(ua)
            ? 'Safari'
            : 'inconnu'
  const systeme = iphone ? 'iPhone / iPad' : android ? 'Android' : windows ? 'Windows' : 'autre'
  return { systeme, navigateur }
}

export default function DiagnosticSon() {
  const [resultat, setResultat] = useState<Resultat>(null)
  const [, rafraichir] = useState(0)
  const { systeme, navigateur } = detecterAppareil()
  const japonaises = voixJaponaises()

  const tester = () => {
    rafraichir((n) => n + 1) // relit la liste des voix
    setResultat({ type: 'attente', texte: 'Lecture de « こんにちは » (konnichiwa)…' })
    let demarre = false
    parler('こんにちは', {
      surDebut: () => {
        demarre = true
        setResultat(
          voixJaponaises().length === 0
            ? {
                type: 'erreur',
                texte:
                  'Le navigateur a lancé la lecture, mais avec une voix non japonaise : elle ne sait pas lire les kana, donc tu n’entends rien (ou presque). Installe une voix japonaise (voir ci-dessous).',
              }
            : {
                type: 'ok',
                texte:
                  'Le navigateur lit le son avec une voix japonaise. Si tu n’entends rien : monte le volume, enlève le mode silencieux (iPhone : bouton sur le côté) et vérifie le Bluetooth.',
              },
        )
      },
      surErreur: (code) =>
        setResultat({ type: 'erreur', texte: `Le navigateur a refusé de lire le son (erreur : ${code}).` }),
    })
    // Si rien ne démarre au bout de 3 secondes, le navigateur bloque en silence
    setTimeout(() => {
      if (!demarre)
        setResultat((r) =>
          r?.type === 'attente'
            ? { type: 'rien', texte: 'Rien ne s’est lancé : le navigateur n’a pas de voix utilisable.' }
            : r,
        )
    }, 3000)
  }

  return (
    <details className="diagnostic">
      <summary>🔧 Pas de son ? Diagnostic</summary>

      <ul className="diagnostic-infos">
        <li>
          Appareil : <strong>{systeme}</strong>, navigateur : <strong>{navigateur}</strong>
        </li>
        <li>
          Voix disponibles : <strong>{nombreDeVoix()}</strong>, dont japonaises :{' '}
          <strong>{japonaises.length}</strong>
        </li>
        {japonaises.map((v) => (
          <li key={v.voiceURI} className="diagnostic-voix">
            {v.name} {v.localService ? '(sur l’appareil)' : '(en ligne)'}
          </li>
        ))}
      </ul>

      <button type="button" className="bouton" onClick={tester}>
        🔊 Tester le son
      </button>
      {resultat && <p className={`diagnostic-resultat diagnostic-${resultat.type}`}>{resultat.texte}</p>}

      <h3>Installer une voix japonaise</h3>
      {systeme === 'iPhone / iPad' && <TutoIphone />}
      {systeme === 'Android' && <TutoAndroid />}
      {systeme === 'Windows' && <TutoWindows navigateur={navigateur} />}
      {systeme === 'autre' && (
        <>
          <TutoIphone />
          <TutoAndroid />
          <TutoWindows navigateur={navigateur} />
        </>
      )}
      <p className="diagnostic-note">
        Après une installation, ferme complètement le navigateur (pas seulement l’onglet), rouvre
        l’appli et relance « Tester le son ».
      </p>
    </details>
  )
}

function TutoIphone() {
  return (
    <div className="tuto">
      <strong>iPhone</strong>
      <ol>
        <li>
          Ouvre <strong>Réglages</strong> et tape <strong>« énoncé »</strong> ou{' '}
          <strong>« Voix »</strong> dans la barre de recherche en haut. Le menu a changé de nom
          avec iOS 26 (en anglais « Read &amp; Speak », avant « Contenu énoncé »), selon les
          versions dans <em>Accessibilité</em> ou <em>Général</em>.
        </li>
        <li>
          Ouvre <strong>Voix</strong>, puis <strong>Japonais</strong>, et télécharge une voix
          (par exemple Kyoko).
        </li>
        <li>Utilise l’appli dans <strong>Safari</strong>.</li>
        <li>Vérifie que le mode silencieux est désactivé et que le volume est monté.</li>
      </ol>
    </div>
  )
}

function TutoAndroid() {
  return (
    <div className="tuto">
      <strong>Android</strong>
      <ol>
        <li>
          Ouvre <strong>Paramètres</strong> et cherche <strong>« Synthèse vocale »</strong> (ou
          « Text-to-speech ») avec la loupe.
        </li>
        <li>
          Choisis le moteur <strong>Google</strong> (appli « Services vocaux Google »), touche la
          roue dentée, puis <strong>Installer les données vocales</strong> → <strong>Japonais</strong>.
        </li>
        <li>Utilise l’appli dans <strong>Chrome</strong>.</li>
      </ol>
    </div>
  )
}

function TutoWindows({ navigateur }: { navigateur: string }) {
  return (
    <div className="tuto">
      <strong>Ordinateur Windows</strong>
      <ol>
        <li>
          Le plus simple : ouvre l’appli dans <strong>Microsoft Edge</strong> ou{' '}
          <strong>Google Chrome</strong>. Ils ont souvent des voix japonaises en ligne sans rien
          installer
          {navigateur === 'Firefox' ? ' (Firefox, lui, n’utilise que les voix de Windows)' : ''}.
        </li>
        <li>
          Sinon, installe la voix dans Windows : <strong>Paramètres</strong> →{' '}
          <strong>Heure et langue</strong> → <strong>Voix</strong> → <strong>Gérer les voix</strong>{' '}
          → <strong>Ajouter des voix</strong> → <strong>Japonais</strong>. Si « Japonais » n’est
          pas proposé : <strong>Heure et langue</strong> → <strong>Langue et région</strong> →{' '}
          <strong>Ajouter une langue</strong> → Japonais, en cochant <em>Synthèse vocale</em>{' '}
          (inutile de la mettre comme langue d’affichage).
        </li>
      </ol>
    </div>
  )
}
