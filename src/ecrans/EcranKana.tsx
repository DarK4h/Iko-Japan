// Écran Kana : le bouton « Mes kana du jour » en premier, le tableau,
// puis une courte explication et la progression par groupe.

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { ORDRE_APPRENTISSAGE, PAQUETS } from '../kana'
import { kanaAReviser, lireProgression } from '../progression'
import { formatDuree, msAvantMinuit, useMaintenant } from '../temps'

export default function EcranKana() {
  const maintenant = useMaintenant(30_000) // mis à jour toutes les 30 s
  const progression = lireProgression()
  const appris = new Set(progression.appris)

  const nbRevisions = kanaAReviser(progression).length
  const revisions = nbRevisions > 0 ? `🔁 ${nbRevisions} à réviser · ` : ''

  let descriptionDuJour: string
  if (progression.lot.length === 0)
    descriptionDuJour = `${revisions}Tous les kana sont appris 🎉`
  else if (progression.lotTermine)
    descriptionDuJour = nbRevisions
      ? `${revisions}nouveaux kana déjà faits ✓`
      : `Fait ✓ · prochains dans ${formatDuree(msAvantMinuit(maintenant), false)}`
  else
    descriptionDuJour = `${revisions}${progression.lot.length} nouveaux kana : ${progression.lot.join(' ')}`

  return (
    <>
      <EnTete titre="Kana" retour="apprendre" />
      <main className="contenu">
        <nav className="liste-cartes">
          <CarteMenu icone="☀" titre="Mes kana du jour" description={descriptionDuJour} vers="jour" />
          <CarteMenu
            icone="表"
            titre="Tableau"
            description="Tous les kana, avec le son"
            vers="tableau"
          />
        </nav>

        <h2 className="titre-section">C'est quoi, les kana ?</h2>
        <p className="intro">
          Le japonais utilise deux alphabets de sons, les <strong>kana</strong>. Chacun a 46
          caractères de base.
        </p>
        <ul className="explications">
          <li>
            <span className="jp">ひらがな</span> <strong>hiragana</strong> : les mots japonais et
            la grammaire.
          </li>
          <li>
            <span className="jp">カタカナ</span> <strong>katakana</strong> : les mots venus
            d'autres langues, comme <span className="jp">コンビニ</span> (konbini, la supérette).
          </li>
        </ul>

        <section className="bloc">
          <h2 className="bloc-titre">
            Ta progression : {appris.size} / {ORDRE_APPRENTISSAGE.length} kana
          </h2>
          <ol className="liste-paquets">
            {PAQUETS.map((p) => {
              const ids = p.lignes.flatMap((l) => l.cases.filter((c) => c !== null).map((c) => c[0]))
              const faits = ids.filter((id) => appris.has(id)).length
              return (
                <li key={p.titre}>
                  <span>{p.titre}</span>
                  <span className="nombre">
                    {faits} / {ids.length}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>
      </main>
    </>
  )
}
