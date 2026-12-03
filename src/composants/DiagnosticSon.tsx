// Diagnostic du son : montre quelles voix le navigateur propose et teste
// la lecture. Sert à comprendre pourquoi on n'entend rien.

import { useState } from 'react'
import { nombreDeVoix, parler, voixJaponaises } from '../audio'
import { langue, t } from '../langue'

type Resultat = { type: 'attente' | 'ok' | 'erreur' | 'rien'; texte: string } | null

// Détecte grossièrement l'appareil et le navigateur, pour afficher le bon tuto
function detecterAppareil() {
  const ua = navigator.userAgent
  const iphone =
    /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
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
            : t('inconnu', 'unknown')
  const systeme = iphone ? 'iPhone / iPad' : android ? 'Android' : windows ? 'Windows' : 'autre'
  // (« autre » sert seulement à choisir les tutos, il n'est pas affiché tel quel)
  return { systeme, navigateur }
}

export default function DiagnosticSon() {
  const [resultat, setResultat] = useState<Resultat>(null)
  const [, rafraichir] = useState(0)
  const { systeme, navigateur } = detecterAppareil()
  const japonaises = voixJaponaises()

  const tester = () => {
    rafraichir((n) => n + 1) // relit la liste des voix
    setResultat({
      type: 'attente',
      texte: t('Lecture de « こんにちは » (konnichiwa)…', 'Playing “こんにちは” (konnichiwa)…'),
    })
    let demarre = false
    parler('こんにちは', {
      surDebut: () => {
        demarre = true
        setResultat(
          voixJaponaises().length === 0
            ? {
                type: 'erreur',
                texte: t(
                  'Le navigateur a lancé la lecture, mais avec une voix non japonaise : elle ne sait pas lire les kana, donc tu n’entends rien (ou presque). Installe une voix japonaise (voir ci-dessous).',
                  'The browser started playing, but with a non-Japanese voice: it can’t read kana, so you hear nothing (or almost). Install a Japanese voice (see below).',
                ),
              }
            : {
                type: 'ok',
                texte: t(
                  'Le navigateur lit le son avec une voix japonaise. Si tu n’entends rien : monte le volume, enlève le mode silencieux (iPhone : bouton sur le côté) et vérifie le Bluetooth.',
                  'The browser is playing the sound with a Japanese voice. If you hear nothing: turn up the volume, turn off silent mode (iPhone: switch on the side) and check Bluetooth.',
                ),
              },
        )
      },
      surErreur: (code) =>
        setResultat({
          type: 'erreur',
          texte: t(
            `Le navigateur a refusé de lire le son (erreur : ${code}).`,
            `The browser refused to play the sound (error: ${code}).`,
          ),
        }),
    })
    // Si rien ne démarre au bout de 3 secondes, le navigateur bloque en silence
    setTimeout(() => {
      if (!demarre)
        setResultat((r) =>
          r?.type === 'attente'
            ? {
                type: 'rien',
                texte: t(
                  'Rien ne s’est lancé : le navigateur n’a pas de voix utilisable.',
                  'Nothing started: the browser has no usable voice.',
                ),
              }
            : r,
        )
    }, 3000)
  }

  return (
    <details className="diagnostic">
      <summary>🔧 {t('Pas de son ? Diagnostic', 'No sound? Diagnostics')}</summary>

      <ul className="diagnostic-infos">
        <li>
          {t('Appareil :', 'Device:')}{' '}
          <strong>{systeme === 'autre' ? t('autre', 'other') : systeme}</strong>,{' '}
          {t('navigateur :', 'browser:')} <strong>{navigateur}</strong>
        </li>
        <li>
          {t('Voix disponibles :', 'Available voices:')} <strong>{nombreDeVoix()}</strong>,{' '}
          {t('dont japonaises :', 'Japanese:')} <strong>{japonaises.length}</strong>
        </li>
        {japonaises.map((v) => (
          <li key={v.voiceURI} className="diagnostic-voix">
            {v.name}{' '}
            {v.localService ? t('(sur l’appareil)', '(on device)') : t('(en ligne)', '(online)')}
          </li>
        ))}
      </ul>

      <button type="button" className="bouton" onClick={tester}>
        🔊 {t('Tester le son', 'Test the sound')}
      </button>
      {resultat && (
        <p className={`diagnostic-resultat diagnostic-${resultat.type}`}>{resultat.texte}</p>
      )}

      <h3>{t('Installer une voix japonaise', 'Install a Japanese voice')}</h3>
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
        {t(
          'Après une installation, ferme complètement le navigateur (pas seulement l’onglet), rouvre l’appli et relance « Tester le son ».',
          'After installing, close the browser completely (not just the tab), reopen the app and run “Test the sound” again.',
        )}
      </p>
    </details>
  )
}

// Les tutos : une version par langue (les noms des menus changent avec la langue du téléphone)
function TutoIphone() {
  if (langue() === 'en')
    return (
      <div className="tuto">
        <strong>iPhone</strong>
        <ol>
          <li>
            Open <strong>Settings</strong> → <strong>Accessibility</strong> → (Vision section){' '}
            <strong>Read &amp; Speak</strong>. On older iOS versions, this menu was called “Spoken
            Content”.
          </li>
          <li>
            Open <strong>Voices</strong>, then <strong>Japanese</strong>, and download a voice (for
            example Kyoko).
          </li>
          <li>
            Use the app in <strong>Safari</strong>.
          </li>
          <li>Check that silent mode is off and the volume is up.</li>
        </ol>
      </div>
    )
  return (
    <div className="tuto">
      <strong>iPhone</strong>
      <ol>
        <li>
          Ouvre <strong>Réglages</strong> → <strong>Accessibilité</strong> → (partie Vision){' '}
          <strong>Lire et énoncer</strong>. Sur les anciennes versions d’iOS, ce menu s’appelait «
          Contenu énoncé ».
        </li>
        <li>
          Ouvre <strong>Voix</strong>, puis <strong>Japonais</strong>, et télécharge une voix (par
          exemple Kyoko).
        </li>
        <li>
          Utilise l’appli dans <strong>Safari</strong>.
        </li>
        <li>Vérifie que le mode silencieux est désactivé et que le volume est monté.</li>
      </ol>
    </div>
  )
}

function TutoAndroid() {
  if (langue() === 'en')
    return (
      <div className="tuto">
        <strong>Android</strong>
        <ol>
          <li>
            Open <strong>Settings</strong> and search for <strong>“Text-to-speech”</strong> with the
            magnifying glass.
          </li>
          <li>
            Choose the <strong>Google</strong> engine (“Speech Services by Google” app), tap the
            gear, then <strong>Install voice data</strong> → <strong>Japanese</strong>.
          </li>
          <li>
            Use the app in <strong>Chrome</strong>.
          </li>
        </ol>
      </div>
    )
  return (
    <div className="tuto">
      <strong>Android</strong>
      <ol>
        <li>
          Ouvre <strong>Paramètres</strong> et cherche <strong>« Synthèse vocale »</strong> (ou «
          Text-to-speech ») avec la loupe.
        </li>
        <li>
          Choisis le moteur <strong>Google</strong> (appli « Services vocaux Google »), touche la
          roue dentée, puis <strong>Installer les données vocales</strong> →{' '}
          <strong>Japonais</strong>.
        </li>
        <li>
          Utilise l’appli dans <strong>Chrome</strong>.
        </li>
      </ol>
    </div>
  )
}

function TutoWindows({ navigateur }: { navigateur: string }) {
  if (langue() === 'en')
    return (
      <div className="tuto">
        <strong>Windows computer</strong>
        <ol>
          <li>
            The easiest way: open the app in <strong>Microsoft Edge</strong> or{' '}
            <strong>Google Chrome</strong>. They often have online Japanese voices without
            installing anything
            {navigateur === 'Firefox' ? ' (Firefox only uses the Windows voices)' : ''}.
          </li>
          <li>
            Otherwise, install the voice in Windows: <strong>Settings</strong> →{' '}
            <strong>Time &amp; language</strong> → <strong>Speech</strong> →{' '}
            <strong>Manage voices</strong> → <strong>Add voices</strong> → <strong>Japanese</strong>
            . If “Japanese” isn’t offered: <strong>Time &amp; language</strong> →{' '}
            <strong>Language &amp; region</strong> → <strong>Add a language</strong> → Japanese,
            ticking <em>Text-to-speech</em> (no need to make it your display language).
          </li>
        </ol>
      </div>
    )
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
          → <strong>Ajouter des voix</strong> → <strong>Japonais</strong>. Si « Japonais » n’est pas
          proposé : <strong>Heure et langue</strong> → <strong>Langue et région</strong> →{' '}
          <strong>Ajouter une langue</strong> → Japonais, en cochant <em>Synthèse vocale</em>{' '}
          (inutile de la mettre comme langue d’affichage).
        </li>
      </ol>
    </div>
  )
}
