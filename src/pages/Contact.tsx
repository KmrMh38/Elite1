import { Mail, MessageSquare, Phone, Instagram, Facebook, Twitter, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-4">
            <MessageSquare className="w-12 h-12 text-cyan-400" />
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Contactez <span className="text-cyan-400">Elite</span>
          </h1>
          <p className="text-xl text-gray-400">
            Notre équipe est là pour vous aider
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-gradient-to-br from-green-500/20 to-green-600/10 border border-green-500/30 rounded-xl p-8 hover:border-green-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]"
          >
            <div className="flex items-start gap-4">
              <div className="p-4 bg-green-500/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-green-400 transition-colors">
                  WhatsApp
                </h3>
                <p className="text-gray-300 mb-3">
                  Contactez-nous directement sur WhatsApp pour une réponse rapide
                </p>
                <span className="text-green-400 font-semibold">
                  +1 (234) 567-890
                </span>
              </div>
            </div>
          </a>

          <a
            href="mailto:contact@elite-esport.com"
            className="group bg-gradient-to-br from-cyan-500/20 to-blue-600/10 border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-500 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
          >
            <div className="flex items-start gap-4">
              <div className="p-4 bg-cyan-500/20 rounded-lg group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-cyan-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                  Email
                </h3>
                <p className="text-gray-300 mb-3">
                  Envoyez-nous un email pour les demandes détaillées
                </p>
                <span className="text-cyan-400 font-semibold">
                  contact@elite-esport.com
                </span>
              </div>
            </div>
          </a>
        </div>

        <div className="bg-gray-900 rounded-xl border border-cyan-500/20 p-8 mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Réseaux <span className="text-cyan-400">Sociaux</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <a
              href="https://instagram.com/elite_esport"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-pink-500/10 to-purple-500/10 border border-pink-500/30 rounded-xl hover:border-pink-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(236,72,153,0.3)]"
            >
              <div className="p-4 bg-pink-500/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Instagram className="w-8 h-8 text-pink-400" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-pink-400 transition-colors">
                Instagram
              </h3>
              <span className="text-gray-400 text-sm">@elite_esport</span>
            </a>

            <a
              href="https://facebook.com/elite.esport"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/30 rounded-xl hover:border-blue-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
            >
              <div className="p-4 bg-blue-500/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Facebook className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">
                Facebook
              </h3>
              <span className="text-gray-400 text-sm">Elite E-Sport</span>
            </a>

            <a
              href="https://twitter.com/elite_esport"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-center gap-3 p-6 bg-gradient-to-br from-sky-500/10 to-cyan-500/10 border border-sky-500/30 rounded-xl hover:border-sky-500 transition-all duration-300 hover:shadow-[0_0_20px_rgba(14,165,233,0.3)]"
            >
              <div className="p-4 bg-sky-500/20 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Twitter className="w-8 h-8 text-sky-400" />
              </div>
              <h3 className="text-xl font-bold group-hover:text-sky-400 transition-colors">
                Twitter / X
              </h3>
              <span className="text-gray-400 text-sm">@elite_esport</span>
            </a>
          </div>
        </div>

        <div className="bg-gray-900 rounded-xl border border-cyan-500/20 p-8">
          <h2 className="text-3xl font-bold mb-6 text-center">
            Questions <span className="text-cyan-400">Fréquentes</span>
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Comment m'inscrire à un tournoi ?",
                a: "Cliquez sur le bouton 'Participer' du tournoi de votre choix. Vous serez redirigé vers le formulaire Google Forms d'inscription."
              },
              {
                q: "Quand sont versés les gains ?",
                a: "Les gains sont versés dans les 48h suivant la fin du tournoi, après vérification des résultats."
              },
              {
                q: "Puis-je annuler mon inscription ?",
                a: "Les annulations doivent être faites au moins 24h avant le début du tournoi. Contactez-nous sur WhatsApp."
              },
              {
                q: "Que faire en cas de litige ?",
                a: "Consultez notre page Règlement pour le processus complet de résolution des litiges."
              }
            ].map((faq, index) => (
              <details
                key={index}
                className="bg-white/5 border border-cyan-500/20 rounded-lg p-4 hover:border-cyan-500/50 transition-colors cursor-pointer group"
              >
                <summary className="font-semibold text-lg flex items-center gap-2 group-hover:text-cyan-400 transition-colors">
                  <Send className="w-5 h-5 text-cyan-400" />
                  {faq.q}
                </summary>
                <p className="mt-3 text-gray-300 pl-7">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400">
            Disponible 7j/7 pour répondre à toutes vos questions
          </p>
        </div>
      </div>
    </div>
  );
}
