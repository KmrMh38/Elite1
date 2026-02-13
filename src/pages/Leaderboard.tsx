import { Trophy, Medal, Award } from 'lucide-react';
import { useState } from 'react';

export default function Leaderboard() {
  const [selectedGame, setSelectedGame] = useState<string>('EA Sports FC');

  const games = ['EA Sports FC', 'Call of Duty', 'PUBG Mobile', 'eFootball'];

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-4">
            <Trophy className="w-12 h-12 text-cyan-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Classement <span className="text-cyan-400">Elite</span>
          </h1>
          <p className="text-xl text-gray-400">
            Les meilleurs joueurs de la communauté
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {games.map((game) => (
            <button
              key={game}
              onClick={() => setSelectedGame(game)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedGame === game
                  ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(6,182,212,0.5)]'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {game}
            </button>
          ))}
        </div>

        <div className="bg-gray-900 rounded-xl border border-cyan-500/20 p-6 md:p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Medal className="w-6 h-6 text-cyan-400" />
            Classement {selectedGame}
          </h2>

          <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6 text-center">
            <p className="text-gray-300 mb-4">
              Le classement est automatiquement mis à jour depuis Google Sheets
            </p>
            <div className="bg-black/50 rounded-lg p-8 border border-cyan-500/20">
              <p className="text-cyan-400 font-semibold mb-2">
                Intégration Google Sheets
              </p>
              <p className="text-sm text-gray-400 mb-4">
                Pour afficher le classement, publiez votre Google Sheet et remplacez l'URL ci-dessous
              </p>
              <code className="text-xs text-gray-500 block bg-black p-3 rounded">
                https://docs.google.com/spreadsheets/d/VOTRE_SHEET_ID/...
              </code>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {[
              { rank: 1, player: 'ProGamer123', points: 2450, wins: 45, losses: 12, icon: Trophy, color: 'text-yellow-400' },
              { rank: 2, player: 'EliteWarrior', points: 2280, wins: 42, losses: 15, icon: Medal, color: 'text-gray-300' },
              { rank: 3, player: 'GamingKing', points: 2150, wins: 38, losses: 18, icon: Award, color: 'text-orange-400' },
              { rank: 4, player: 'ShadowNinja', points: 1980, wins: 35, losses: 20, icon: null, color: '' },
              { rank: 5, player: 'CyberAce', points: 1850, wins: 32, losses: 22, icon: null, color: '' }
            ].map((player) => (
              <div
                key={player.rank}
                className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 ${
                  player.rank <= 3
                    ? 'bg-cyan-500/10 border border-cyan-500/30'
                    : 'bg-white/5 border border-gray-700'
                }`}
              >
                <div className={`w-12 h-12 flex items-center justify-center rounded-full font-bold text-lg ${
                  player.rank === 1 ? 'bg-yellow-500/20 text-yellow-400' :
                  player.rank === 2 ? 'bg-gray-400/20 text-gray-300' :
                  player.rank === 3 ? 'bg-orange-500/20 text-orange-400' :
                  'bg-white/10 text-gray-400'
                }`}>
                  {player.icon ? <player.icon className={`w-6 h-6 ${player.color}`} /> : player.rank}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{player.player}</h3>
                  <div className="flex gap-4 text-sm text-gray-400 mt-1">
                    <span>V: {player.wins}</span>
                    <span>D: {player.losses}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-cyan-400 font-bold text-xl">{player.points}</div>
                  <div className="text-gray-400 text-xs">Points</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center text-gray-400">
          <p className="text-sm">
            Le classement est mis à jour après chaque vérification des résultats.
          </p>
        </div>
      </div>
    </div>
  );
}
