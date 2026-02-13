import { Calendar, Trophy, Users, DollarSign } from 'lucide-react';
import { tournaments } from '../data/tournaments';
import { useState } from 'react';

export default function Tournaments() {
  const [selectedGame, setSelectedGame] = useState<string>('all');

  const games = ['all', ...Array.from(new Set(tournaments.map(t => t.game)))];

  const filteredTournaments = selectedGame === 'all'
    ? tournaments
    : tournaments.filter(t => t.game === selectedGame);

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Nos <span className="text-cyan-400">Tournois</span>
          </h1>
          <p className="text-xl text-gray-400">
            Rejoignez les meilleurs joueurs et remportez des prix incroyables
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
              {game === 'all' ? 'Tous les jeux' : game}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTournaments.map((tournament) => (
            <div
              key={tournament.id}
              className="bg-gray-900 rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] group"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={tournament.image}
                  alt={tournament.game}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                  <span className="px-3 py-1 bg-black/70 backdrop-blur-sm rounded-full text-sm font-bold text-white">
                    {tournament.game}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    tournament.status === 'ongoing'
                      ? 'bg-green-500 text-black'
                      : 'bg-cyan-500 text-black'
                  }`}>
                    {tournament.status === 'ongoing' ? 'EN COURS' : 'BIENTÔT'}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-400 transition-colors">
                  {tournament.title}
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Calendar className="w-5 h-5 text-cyan-400" />
                    <span>{new Date(tournament.date).toLocaleDateString('fr-FR', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-cyan-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Prize Pool: </span>
                      <span className="text-cyan-400 font-bold text-lg">{tournament.prize}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-300">
                    <DollarSign className="w-5 h-5 text-cyan-400" />
                    <div>
                      <span className="text-gray-400 text-sm">Inscription: </span>
                      <span className="font-semibold">{tournament.entryFee}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-cyan-400" />
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Participants</span>
                        <span className="text-white font-semibold">
                          {tournament.participants}/{tournament.maxParticipants}
                        </span>
                      </div>
                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-cyan-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${(tournament.participants / tournament.maxParticipants) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>

                <a
                  href={tournament.formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-300 text-center shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
                >
                  Participer Maintenant
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
