import { Calendar, Trophy, Users, ArrowRight } from 'lucide-react';
import { tournaments } from '../data/tournaments';
import { Page } from '../types';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const ongoingTournaments = tournaments.filter(t => t.status === 'ongoing');
  const upcomingTournaments = tournaments.filter(t => t.status === 'upcoming');
  const totalPrizePool = tournaments.reduce((acc, t) => acc + parseInt(t.prize.replace(/[^0-9]/g, '')), 0);

  return (
    <div className="min-h-screen bg-black text-white">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-black to-black"></div>
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-20"></div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Elite
            </span>
          </h1>
          <p className="text-2xl md:text-4xl font-light mb-8 text-gray-300">
            J'ai un talent de malade.
          </p>
          <p className="text-lg md:text-xl text-gray-400 mb-12">
            La plateforme ultime pour les tournois e-sport en ligne
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('tournaments')}
              className="group px-8 py-4 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-300 shadow-[0_0_30px_rgba(6,182,212,0.5)] hover:shadow-[0_0_50px_rgba(6,182,212,0.8)] flex items-center justify-center gap-2"
            >
              S'inscrire maintenant
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('leaderboard')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-all duration-300 border border-cyan-500/50"
            >
              Voir le classement
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 bg-white/5 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
              <Trophy className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-cyan-400 mb-2">
                {totalPrizePool.toLocaleString()} FCFA
              </h3>
              <p className="text-gray-400">Prize Pool Total</p>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
              <Users className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-cyan-400 mb-2">
                {tournaments.reduce((acc, t) => acc + t.participants, 0)}+
              </h3>
              <p className="text-gray-400">Joueurs Actifs</p>
            </div>
            <div className="text-center p-6 bg-white/5 rounded-xl border border-cyan-500/20 hover:border-cyan-500/50 transition-all duration-300">
              <Calendar className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-cyan-400 mb-2">
                {tournaments.length}
              </h3>
              <p className="text-gray-400">Tournois Actifs</p>
            </div>
          </div>

          {ongoingTournaments.length > 0 && (
            <>
              <h2 className="text-4xl font-bold mb-8 text-center">
                Tournois <span className="text-cyan-400">En Cours</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {ongoingTournaments.map((tournament) => (
                  <TournamentCard key={tournament.id} tournament={tournament} />
                ))}
              </div>
            </>
          )}

          <h2 className="text-4xl font-bold mb-8 text-center">
            Prochains <span className="text-cyan-400">Tournois</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingTournaments.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function TournamentCard({ tournament }: { tournament: typeof tournaments[0] }) {
  return (
    <div className="group bg-gray-900 rounded-xl overflow-hidden border border-cyan-500/20 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]">
      <div className="relative h-48 overflow-hidden">
        <img
          src={tournament.image}
          alt={tournament.game}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
        <div className="absolute top-4 right-4">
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
        <h3 className="text-xl font-bold mb-2 text-white group-hover:text-cyan-400 transition-colors">
          {tournament.title}
        </h3>
        <p className="text-gray-400 mb-4">{tournament.game}</p>
        <div className="space-y-2 mb-4 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Date:</span>
            <span className="text-white">{new Date(tournament.date).toLocaleDateString('fr-FR')}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Prize Pool:</span>
            <span className="text-cyan-400 font-bold">{tournament.prize}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Inscription:</span>
            <span className="text-white">{tournament.entryFee}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Participants:</span>
            <span className="text-white">{tournament.participants}/{tournament.maxParticipants}</span>
          </div>
        </div>
        <a
          href={tournament.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-300 text-center shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)]"
        >
          Participer
        </a>
      </div>
    </div>
  );
}
