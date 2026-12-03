// Module Au quotidien (anciennement « Vie pratique ») : le konbini, les transports et le tri des déchets.
// Chaque partie : les points à savoir, les mots à reconnaître (avec audio),
// un raccourci vers le vocabulaire ou les phrases, et des liens utiles.
// Tout le texte marche hors ligne (seuls les liens ont besoin d'internet).

import { useVoixJaponaise } from '../audio'
import AlerteVoix from '../composants/AlerteVoix'
import EnTete from '../composants/EnTete'
import ListeLiens from '../composants/ListeLiens'
import { PARTIES, REGLES_TRAIN, VIE_PRATIQUE_VERIFIE_LE } from '../data/viePratique'
import { lienVers } from '../navigation'
import { CarteMot } from './EcranTheme'

export default function EcranViePratique() {
  const etatVoix = useVoixJaponaise()

  return (
    <>
      <EnTete titre="Au quotidien" retour="accueil" />
      <main className="contenu">
        <p className="intro">
          Le quotidien au Japon : le konbini, le train et le tri des déchets. Touche un mot pour
          l'écouter.
        </p>
        <AlerteVoix etat={etatVoix} />

        {PARTIES.map((p) => (
          <section key={p.id} aria-labelledby={`vp-${p.id}`}>
            <h2 className="titre-section" id={`vp-${p.id}`}>
              <span aria-hidden="true">{p.icone}</span> {p.titre}
            </h2>
            <div className="bloc">
              <ul className="explications explications-serrees">
                {p.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>

            {p.id === 'transports' && (
              <div className="bloc">
                <h3 className="bloc-titre">Dans le train</h3>
                <ul className="explications explications-serrees">
                  {REGLES_TRAIN.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            <h3 className="titre-section">{p.motsTitre}</h3>
            <ul className="liste-mots">
              {p.mots.map((m) => (
                <CarteMot key={m.id} mot={m} affichage="kana" />
              ))}
            </ul>

            {p.raccourci && (
              <a
                className="bouton bouton-secondaire bouton-large"
                href={lienVers(p.raccourci.ecran, p.raccourci.parametre)}
              >
                {p.raccourci.libelle}
              </a>
            )}

            <h3 className="titre-section">Liens utiles</h3>
            <ListeLiens liens={p.liens} />
          </section>
        ))}

        <p className="verification">
          Infos vérifiées le {VIE_PRATIQUE_VERIFIE_LE} sur les sites de JR East, du métro de Tokyo,
          de Seven Bank et de la ville de Yokohama. Les règles du tri changent selon ta mairie :
          suis toujours le guide de ta ville.
        </p>
      </main>
    </>
  )
}
