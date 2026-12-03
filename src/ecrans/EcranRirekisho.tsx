// Le rirekisho (履歴書), le CV japonais : quand il est utile, ses rubriques (avec l'audio)
// et quelques conseils pour le remplir. Ouvert depuis Travail → « Préparer ton CV ».

import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import MotsDeroulants from '../composants/MotsDeroulants'
import EnTete from '../composants/EnTete'
import { couleursModule } from '../modules'
import ListeLiens from '../composants/ListeLiens'
import {
  CONSEILS_RIREKISHO,
  CONSEILS_RIREKISHO_EN,
  RUBRIQUES_RIREKISHO,
  TRAVAIL_VERIFIE_LE,
  TRAVAIL_VERIFIE_LE_EN,
} from '../data/travail'
import { langue, selonLangue, t } from '../langue'

export default function EcranRirekisho() {
  const etatVoix = useVoixJaponaise()
  return (
    <>
      <EnTete titre={t('Le rirekisho', 'The rirekisho')} retour="travail" module="travail" />
      <main className="contenu" style={couleursModule('travail')}>
        <p className="intro">
          {langue() === 'en' ? (
            <>
              The <span lang="ja">履歴書</span> (rirekisho) is the Japanese CV. For most part-time
              jobs open to foreigners, an English CV is enough: only prepare a rirekisho if the
              employer asks for it.
            </>
          ) : (
            <>
              Le <span lang="ja">履歴書</span> (rirekisho) est le CV japonais. Pour la plupart des
              petits boulots ouverts aux étrangers, un CV en anglais suffit : prépare un rirekisho
              seulement si l'employeur le demande.
            </>
          )}
        </p>

        <section className="bloc">
          <h2 className="bloc-titre">{t('Bon à savoir', 'Good to know')}</h2>
          <ul className="explications explications-serrees">
            {selonLangue(CONSEILS_RIREKISHO, CONSEILS_RIREKISHO_EN).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <MotsDeroulants
          titre={t('Les rubriques à remplir', 'The sections to fill in')}
          mots={RUBRIQUES_RIREKISHO}
        >
          <p className="astuce">
            {t(
              "Dans l'ordre où elles apparaissent. Touche un mot pour l'écouter.",
              'In the order they appear. Tap a word to hear it.',
            )}
          </p>
          <AlerteVoix etat={etatVoix} />
        </MotsDeroulants>

        <ListeLiens
          liens={[
            {
              nom: t(
                'pvtistes.net : CV, lettre de motivation et entretien',
                'pvtistes.net: CV, cover letter and interview',
              ),
              url: 'https://pvtistes.net/dossiers/trouver-du-travail-au-japon/4/',
              description: t(
                'Un modèle de rirekisho commenté, et les conseils pour la photo.',
                'An annotated rirekisho template, and tips for the photo (in French).',
              ),
            },
          ]}
        />

        <p className="verification">
          {t(
            `Infos vérifiées le ${TRAVAIL_VERIFIE_LE} sur pvtistes.net. Les liens ont besoin d'internet.`,
            `Information checked on ${TRAVAIL_VERIFIE_LE_EN} on pvtistes.net. Links need the internet.`,
          )}
        </p>
      </main>
    </>
  )
}
