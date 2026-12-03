// Écran Kana : « Mes kana du jour », le tableau, et la progression par groupe.
// (L'explication « C'est quoi, les kana ? » est en bas du Tableau ;
// les kana déjà connus se règlent dans Réglages → Connaissances.)

import CarteMenu from '../composants/CarteMenu'
import EnTete from '../composants/EnTete'
import { ORDRE_APPRENTISSAGE, PAQUETS } from '../kana'
import { idsDuPaquet } from '../niveau'
import { kanaAReviser, lireProgression } from '../progression'
import { formatDuree, msAvantMinuit, useMaintenant } from '../temps'
import { t } from '../langue'

export default function EcranKana() {
  const maintenant = useMaintenant(30_000) // mis à jour toutes les 30 s
  const progression = lireProgression()
  const appris = new Set(progression.appris)

  const nbRevisions = kanaAReviser(progression).length
  const revisions = nbRevisions > 0 ? `🔁 ${nbRevisions} ${t('à réviser', 'to review')} · ` : ''

  let descriptionDuJour: string
  if (progression.lot.length === 0)
    descriptionDuJour = `${revisions}${t('Tous les kana sont appris', 'All kana learned')} 🎉`
  else if (progression.lotTermine)
    descriptionDuJour = nbRevisions
      ? `${revisions}${t('nouveaux kana déjà faits', 'new kana already done')} ✓`
      : `${t('Fait', 'Done')} ✓ · ${t('prochains dans', 'next in')} ${formatDuree(msAvantMinuit(maintenant), false)}`
  else
    descriptionDuJour = `${revisions}${progression.lot.length} ${t('nouveaux kana :', 'new kana:')} ${progression.lot.join(' ')}`

  return (
    <>
      <EnTete titre="Kana" retour="apprendre" />
      <main className="contenu">
        <nav className="liste-cartes">
          <CarteMenu
            icone="☀"
            titre={t('Mes kana du jour', 'My kana of the day')}
            description={descriptionDuJour}
            vers="jour"
          />
          <CarteMenu
            icone="表"
            titre={t('Tableau', 'Chart')}
            description={t('Tous les kana, avec le son', 'All the kana, with audio')}
            vers="tableau"
          />
        </nav>

        <section className="bloc">
          <h2 className="bloc-titre">
            {t('Ta progression :', 'Your progress:')} {appris.size} / {ORDRE_APPRENTISSAGE.length}{' '}
            kana
          </h2>
          <ol className="liste-paquets">
            {PAQUETS.map((p) => {
              const ids = idsDuPaquet(p)
              const faits = ids.filter((id) => appris.has(id)).length
              return (
                <li key={p.titre}>
                  <span>{t(p.titre, p.titreEn)}</span>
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
