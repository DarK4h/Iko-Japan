// Le rirekisho (履歴書), le CV japonais : quand il est utile, ses rubriques (avec l'audio)
// et quelques conseils pour le remplir. Ouvert depuis Travail → « Préparer ton CV ».

import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import { CONSEILS_RIREKISHO, RUBRIQUES_RIREKISHO, TRAVAIL_VERIFIE_LE } from '../data/travail'
import { CarteMot } from './EcranTheme'

export default function EcranRirekisho() {
  const etatVoix = useVoixJaponaise()
  return (
    <>
      <EnTete titre="Le rirekisho" retour="travail" />
      <main className="contenu">
        <p className="intro">
          Le <span lang="ja">履歴書</span> (rirekisho) est le CV japonais. Pour la plupart des
          petits boulots ouverts aux étrangers, un CV en anglais suffit : prépare un rirekisho
          seulement si l'employeur le demande.
        </p>

        <section className="bloc">
          <h2 className="bloc-titre">Bon à savoir</h2>
          <ul className="explications explications-serrees">
            {CONSEILS_RIREKISHO.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <h2 className="titre-section">Les rubriques à remplir</h2>
        <p className="astuce">Dans l'ordre où elles apparaissent. Touche un mot pour l'écouter.</p>
        <AlerteVoix etat={etatVoix} />
        <ul className="liste-mots">
          {RUBRIQUES_RIREKISHO.map((m) => (
            <CarteMot key={m.id} mot={m} affichage="kana" />
          ))}
        </ul>

        <ListeLiens
          liens={[
            {
              nom: 'pvtistes.net : CV, lettre de motivation et entretien',
              url: 'https://pvtistes.net/dossiers/trouver-du-travail-au-japon/4/',
              description: 'Un modèle de rirekisho commenté, et les conseils pour la photo.',
            },
          ]}
        />

        <p className="verification">
          Infos vérifiées le {TRAVAIL_VERIFIE_LE} sur pvtistes.net. Les liens ont besoin d'internet.
        </p>
      </main>
    </>
  )
}
