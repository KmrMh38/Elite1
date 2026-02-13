import { Star, Gamepad2, Handshake, TrendingUp, Users, Trophy } from 'lucide-react';

export default function Sponsor() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-4">
            <Handshake className="w-12 h-12 text-cyan-400" />
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Devenez <span className="text-cyan-400">Sponsor</span>
          </h1>
          <p className="text-xl text-gray-400">
            Associez votre marque à la communauté e-sport Elite
          </p>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            Pourquoi Sponsoriser <span className="text-cyan-400">Elite</span> ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              { icon: Users, title: 'Audience Engagée', desc: 'Des milliers de joueurs passionnés' },
              { icon: TrendingUp, title: 'Visibilité Maximale', desc: 'Exposition sur tous nos canaux' },
              { icon: Trophy, title: 'Tournois Réguliers', desc: 'Évènements tout au long de l\'année' }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-block p-4 bg-cyan-500/20 rounded-full mb-4">
                  <item.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gray-900 border border-yellow-500/30 rounded-xl p-8 hover:border-yellow-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,179,8,0.3)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">Bronze</h3>
              <Star className="w-8 h-8 text-yellow-600" />
            </div>
            <p className="text-3xl font-bold text-yellow-600 mb-6">50K FCFA</p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Logo sur le site web</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Mention sur les réseaux sociaux</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Citation lors des tournois</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-900 border border-gray-400/50 rounded-xl p-8 hover:border-gray-300 transition-all duration-300 hover:shadow-[0_0_30px_rgba(209,213,219,0.3)] transform md:scale-105">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">Silver</h3>
              <Star className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-3xl font-bold text-gray-400 mb-6">100K FCFA</p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Tout du pack Bronze</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Logo sur les streams</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Post dédié par mois</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Bannière personnalisée</span>
              </li>
            </ul>
          </div>

          <div className="bg-gray-900 border border-yellow-500/50 rounded-xl p-8 hover:border-yellow-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(250,204,21,0.4)]">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">Gold</h3>
              <Star className="w-8 h-8 text-yellow-400" />
            </div>
            <p className="text-3xl font-bold text-yellow-400 mb-6">200K FCFA</p>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Tout du pack Silver</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Tournoi à votre nom</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Logo XXL partout</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Collaboration exclusive</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">✓</span>
                <span>Statistiques mensuelles</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl border border-cyan-500/20 p-8 mb-12">
          <div className="flex items-center gap-3 mb-6">
            <Gamepad2 className="w-8 h-8 text-cyan-400" />
            <h2 className="text-3xl font-bold">
              Proposer un <span className="text-cyan-400">Jeu</span>
            </h2>
          </div>
          <p className="text-gray-300 mb-6">
            Vous avez un jeu que vous aimeriez voir dans nos tournois ? Nous sommes toujours à l'écoute de notre communauté !
          </p>
          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6">
            <h3 className="font-bold text-lg mb-4">Critères pour un nouveau jeu :</h3>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Popularité et communauté active</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Mode compétitif équitable</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Disponible sur console ou mobile</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-400">•</span>
                <span>Intérêt démontré de la communauté</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <a
            href="https://forms.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-12 py-4 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] text-lg"
          >
            Contactez-nous pour Sponsoring
          </a>
          <p className="text-gray-400 mt-4">
            ou envoyez-nous un email à <span className="text-cyan-400">sponsor@elite-esport.com</span>
          </p>
        </div>
      </div>
    </div>
  );
}
