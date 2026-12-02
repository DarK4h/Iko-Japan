// Comptes utilisateurs (Firebase Authentication).
//
// Firebase est assez lourd : on ne le télécharge que quand on en a besoin
// (import(...) « dynamique »), pour que l'appli reste rapide à ouvrir.
// Le compte est facultatif : sans compte, tout marche sur l'appareil, hors ligne.

import { useEffect, useState } from 'react'
import type { Auth, User } from 'firebase/auth'
import { FIREBASE_CONFIG } from './firebaseConfig'
import { surConnexion, surDeconnexion } from './synchro'

type Outils = {
  auth: Auth
  mod: typeof import('firebase/auth')
}

let chargement: Promise<Outils> | null = null

// « 1 » = quelqu'un était connecté la dernière fois. À l'ouverture de l'appli,
// main.tsx regarde ce drapeau pour savoir s'il faut charger Firebase et lancer la synchro.
const CLE_CONNECTE = 'pvt.compte.connecte'

export function etaitConnecte(): boolean {
  try {
    return localStorage.getItem(CLE_CONNECTE) === '1'
  } catch {
    return false
  }
}

// true quand l'appli tourne avec « npm run dev:test » : elle se branche alors sur le
// Firebase d'entraînement de ce PC (npm run emulateurs), jamais sur le vrai.
export const EMULATEURS = import.meta.env.VITE_EMULATEURS === '1'
export const PROJET_EMULATEURS = 'demo-pvt-japan-helper'

// Charge Firebase une seule fois, puis renvoie toujours le même objet.
export function chargerAuth(): Promise<Outils> {
  if (!chargement) {
    chargement = (async () => {
      const [{ initializeApp }, mod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
      ])
      // En mode test (npm run dev:test), on utilise un faux projet « demo-… » :
      // impossible de toucher au vrai Firebase par erreur.
      const app = initializeApp(
        EMULATEURS ? { ...FIREBASE_CONFIG, projectId: PROJET_EMULATEURS } : FIREBASE_CONFIG,
      )
      const auth = mod.getAuth(app)
      auth.languageCode = 'fr' // e-mails de Firebase (mot de passe oublié) en français
      if (EMULATEURS) {
        mod.connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
      }

      // Connexion / déconnexion : on lance ou on arrête la synchro.
      mod.onAuthStateChanged(auth, (u) => {
        try {
          if (u) localStorage.setItem(CLE_CONNECTE, '1')
          else localStorage.removeItem(CLE_CONNECTE)
        } catch {
          // stockage indisponible
        }
        if (u) surConnexion(u.uid)
        else surDeconnexion()
      })
      return { auth, mod }
    })()
    // Si le chargement échoue (pas de réseau…), on pourra réessayer plus tard.
    chargement.catch(() => {
      chargement = null
    })
  }
  return chargement
}

export type EtatCompte =
  | { statut: 'chargement' }
  | { statut: 'indisponible' } // Firebase n'a pas pu être chargé (hors ligne ?)
  | { statut: 'deconnecte' }
  | { statut: 'connecte'; utilisateur: User }

// « Hook » React : dit si quelqu'un est connecté, et se met à jour tout seul.
export function useCompte(): EtatCompte {
  const [etat, setEtat] = useState<EtatCompte>({ statut: 'chargement' })

  useEffect(() => {
    let arreter: (() => void) | undefined
    let fini = false
    chargerAuth()
      .then(({ auth, mod }) => {
        if (fini) return
        arreter = mod.onAuthStateChanged(auth, (u) =>
          setEtat(u ? { statut: 'connecte', utilisateur: u } : { statut: 'deconnecte' }),
        )
      })
      .catch(() => !fini && setEtat({ statut: 'indisponible' }))
    return () => {
      fini = true
      arreter?.()
    }
  }, [])

  return etat
}

// Renvoie true si le compte Google vient d'être créé (première connexion à l'appli).
export async function connecterAvecGoogle(): Promise<boolean> {
  const { auth, mod } = await chargerAuth()
  const fournisseur = new mod.GoogleAuthProvider()
  fournisseur.setCustomParameters({ prompt: 'select_account' }) // laisse choisir le compte Google
  const resultat = await mod.signInWithPopup(auth, fournisseur)
  return mod.getAdditionalUserInfo(resultat)?.isNewUser ?? false
}

export async function connecterAvecEmail(email: string, motDePasse: string): Promise<void> {
  const { auth, mod } = await chargerAuth()
  await mod.signInWithEmailAndPassword(auth, email.trim(), motDePasse)
}

export async function creerCompteEmail(email: string, motDePasse: string): Promise<void> {
  const { auth, mod } = await chargerAuth()
  await mod.createUserWithEmailAndPassword(auth, email.trim(), motDePasse)
}

// true si le compte se connecte avec e-mail + mot de passe (sinon : Google).
export function compteAvecMotDePasse(u: User): boolean {
  return u.providerData.some((p) => p.providerId === 'password')
}

// Supprimer un compte demande une connexion récente : on redemande donc le mot de passe
// (ou on rouvre la fenêtre Google) juste avant.
async function reconnecter(motDePasse: string): Promise<User> {
  const { auth, mod } = await chargerAuth()
  const u = auth.currentUser
  if (!u) throw Object.assign(new Error('Pas connecté'), { code: 'auth/no-current-user' })
  if (compteAvecMotDePasse(u) && u.email) {
    await mod.reauthenticateWithCredential(u, mod.EmailAuthProvider.credential(u.email, motDePasse))
  } else {
    const fournisseur = new mod.GoogleAuthProvider()
    fournisseur.setCustomParameters({ prompt: 'select_account' })
    await mod.reauthenticateWithPopup(u, fournisseur)
  }
  return u
}

// Supprime pour de bon : la copie en ligne, puis le compte lui-même.
// (supprimerEnLigne est passé en paramètre pour ne pas charger la synchro ici.)
export async function supprimerCompte(
  motDePasse: string,
  supprimerEnLigne: (id: string) => Promise<void>,
): Promise<void> {
  const u = await reconnecter(motDePasse)
  const { mod } = await chargerAuth()
  await supprimerEnLigne(u.uid)
  await mod.deleteUser(u)
}

export async function envoyerMotDePasseOublie(email: string): Promise<void> {
  const { auth, mod } = await chargerAuth()
  await mod.sendPasswordResetEmail(auth, email.trim())
}

export async function deconnecter(): Promise<void> {
  const { auth, mod } = await chargerAuth()
  await mod.signOut(auth)
}

// Transforme une erreur Firebase en phrase compréhensible.
// Renvoie null quand il n'y a rien à afficher (la personne a juste fermé la fenêtre Google).
export function messageErreur(e: unknown): string | null {
  const code = (e as { code?: string })?.code ?? ''
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return null
    case 'auth/popup-blocked':
      return 'La fenêtre de connexion Google a été bloquée. Autorise les fenêtres pop-up pour ce site, puis réessaie.'
    case 'auth/invalid-email':
      return "Cette adresse e-mail n'a pas l'air valide."
    case 'auth/missing-password':
      return 'Écris ton mot de passe.'
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-mail ou mot de passe incorrect.'
    case 'auth/email-already-in-use':
      return 'Un compte existe déjà avec cet e-mail. Choisis « Déjà inscrit ».'
    case 'auth/weak-password':
      return 'Mot de passe trop court : il faut au moins 6 caractères.'
    case 'auth/too-many-requests':
      return "Trop d'essais. Attends quelques minutes avant de réessayer."
    case 'auth/user-mismatch':
      return "Ce n'est pas le compte connecté : choisis le même compte Google."
    case 'auth/requires-recent-login':
      return 'Par sécurité, déconnecte-toi puis reconnecte-toi, et réessaie.'
    case 'hors-ligne':
    case 'auth/network-request-failed':
      return "Pas de connexion internet. Il faut du réseau pour se connecter (l'appli, elle, marche hors ligne)."
    case 'auth/unauthorized-domain':
      return "Cette adresse du site n'est pas autorisée dans Firebase (Authentication → Paramètres → Domaines autorisés)."
    case 'auth/configuration-not-found':
    case 'auth/operation-not-allowed':
      return "Ce mode de connexion n'est pas activé dans Firebase (Authentication → Sign-in method)."
    default:
      return `Ça n'a pas marché (${code || 'erreur inconnue'}). Réessaie dans un moment.`
  }
}
