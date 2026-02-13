import { Shield, AlertTriangle, CheckCircle, XCircle, Scale } from 'lucide-react';

export default function Rules() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-4">
            <Shield className="w-12 h-12 text-cyan-400" />
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Règlement <span className="text-cyan-400">Elite</span>
          </h1>
          <p className="text-xl text-gray-400">
            Règles et directives pour tous les participants
          </p>
        </div>

        <div className="space-y-8">
          <section className="bg-gray-900 rounded-xl border border-cyan-500/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-green-400" />
              <h2 className="text-3xl font-bold">Règles Générales</h2>
            </div>
            <div className="space-y-4 text-gray-300">
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">1.</span>
                <p>Tous les participants doivent s'inscrire via le formulaire Google Forms officiel avant la date limite.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">2.</span>
                <p>Les frais d'inscription doivent être payés avant le début du tournoi. Aucun remboursement ne sera effectué après confirmation.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">3.</span>
                <p>Chaque match doit être joué à l'heure prévue. Un retard de plus de 15 minutes entraînera une disqualification automatique.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">4.</span>
                <p>Les captures d'écran du résultat final sont OBLIGATOIRES. Sans preuve, le match sera invalidé.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">5.</span>
                <p>Le fair-play est requis en tout temps. Tout comportement irrespectueux sera sanctionné.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">6.</span>
                <p>Les paramètres de jeu doivent être conformes aux règles spécifiques de chaque tournoi.</p>
              </div>
            </div>
          </section>

          <section className="bg-gray-900 rounded-xl border border-red-500/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <XCircle className="w-8 h-8 text-red-400" />
              <h2 className="text-3xl font-bold">Comportements Interdits</h2>
            </div>
            <div className="space-y-4 text-gray-300">
              <div className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <p><strong>Triche et Hacking:</strong> Utilisation de logiciels tiers, mods, ou exploits de jeu.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <p><strong>Smurfing:</strong> Utilisation de comptes secondaires pour jouer contre des joueurs de niveau inférieur.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <p><strong>Insultes et Harcèlement:</strong> Tout comportement toxique envers les autres joueurs.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <p><strong>Match Fixing:</strong> Arrangement de résultats ou collusion entre joueurs.</p>
              </div>
              <div className="flex gap-3">
                <span className="text-red-400 font-bold">✗</span>
                <p><strong>Falsification de Résultats:</strong> Modification ou fabrication de captures d'écran.</p>
              </div>
            </div>
          </section>

          <section className="bg-gray-900 rounded-xl border border-yellow-500/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <AlertTriangle className="w-8 h-8 text-yellow-400" />
              <h2 className="text-3xl font-bold">Sanctions</h2>
            </div>
            <div className="space-y-4">
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <h3 className="text-yellow-400 font-bold mb-2">Avertissement</h3>
                <p className="text-gray-300">
                  Pour infractions mineures (retard léger, oubli de screenshot). Trois avertissements = disqualification.
                </p>
              </div>
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                <h3 className="text-orange-400 font-bold mb-2">Disqualification Temporaire</h3>
                <p className="text-gray-300">
                  Suspension d'1 à 3 tournois pour comportement antisportif ou non-respect répété des règles.
                </p>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <h3 className="text-red-400 font-bold mb-2">Ban Permanent</h3>
                <p className="text-gray-300">
                  Exclusion définitive de tous les tournois Elite pour triche, hacking, ou comportements graves.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-gray-900 rounded-xl border border-cyan-500/20 p-8">
            <div className="flex items-center gap-3 mb-6">
              <Scale className="w-8 h-8 text-cyan-400" />
              <h2 className="text-3xl font-bold">Processus de Litige</h2>
            </div>
            <div className="space-y-4 text-gray-300">
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">1.</span>
                <div>
                  <p className="font-semibold mb-1">Signalement</p>
                  <p className="text-sm">Contactez immédiatement l'équipe Elite via WhatsApp ou le formulaire de contact avec toutes les preuves (screenshots, vidéos).</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">2.</span>
                <div>
                  <p className="font-semibold mb-1">Examen</p>
                  <p className="text-sm">L'équipe Elite examine les preuves des deux parties dans un délai de 24-48 heures.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">3.</span>
                <div>
                  <p className="font-semibold mb-1">Décision</p>
                  <p className="text-sm">Une décision finale est rendue et communiquée aux deux parties. Cette décision est DÉFINITIVE.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-cyan-400 font-bold">4.</span>
                <div>
                  <p className="font-semibold mb-1">Sanctions</p>
                  <p className="text-sm">Les sanctions appropriées sont appliquées selon la gravité de l'infraction.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6 text-center">
            <p className="text-gray-300">
              <span className="font-bold text-cyan-400">Important:</span> En participant aux tournois Elite, vous acceptez automatiquement l'ensemble de ces règles. L'ignorance du règlement ne sera pas une excuse valable.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
