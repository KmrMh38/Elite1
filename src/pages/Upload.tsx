import { Upload as UploadIcon, Image, Send } from 'lucide-react';
import { useState } from 'react';

export default function Upload() {
  const [formData, setFormData] = useState({
    playerName: '',
    opponentName: '',
    game: '',
    score: '',
    opponentScore: '',
    screenshot: null as File | null
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open('https://forms.google.com', '_blank');
  };

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block p-4 bg-cyan-500/10 rounded-full mb-4">
            <UploadIcon className="w-12 h-12 text-cyan-400" />
          </div>
          <h1 className="text-5xl font-bold mb-4">
            Upload <span className="text-cyan-400">Résultat</span>
          </h1>
          <p className="text-xl text-gray-400">
            Soumettez les résultats de votre match avec une capture d'écran
          </p>
        </div>

        <div className="bg-gray-900 rounded-xl border border-cyan-500/20 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Votre Nom / Pseudo
              </label>
              <input
                type="text"
                value={formData.playerName}
                onChange={(e) => setFormData({...formData, playerName: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="Entrez votre nom"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Nom de l'Adversaire
              </label>
              <input
                type="text"
                value={formData.opponentName}
                onChange={(e) => setFormData({...formData, opponentName: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder="Nom de votre adversaire"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Jeu
              </label>
              <select
                value={formData.game}
                onChange={(e) => setFormData({...formData, game: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors"
                required
              >
                <option value="">Sélectionnez un jeu</option>
                <option value="EA Sports FC">EA Sports FC</option>
                <option value="Call of Duty">Call of Duty</option>
                <option value="PUBG Mobile">PUBG Mobile</option>
                <option value="eFootball">eFootball</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Votre Score
                </label>
                <input
                  type="number"
                  value={formData.score}
                  onChange={(e) => setFormData({...formData, score: e.target.value})}
                  className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="0"
                  required
                  min="0"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-300 mb-2">
                  Score Adversaire
                </label>
                <input
                  type="number"
                  value={formData.opponentScore}
                  onChange={(e) => setFormData({...formData, opponentScore: e.target.value})}
                  className="w-full px-4 py-3 bg-black border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-500 transition-colors"
                  placeholder="0"
                  required
                  min="0"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-2">
                Capture d'écran du résultat
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setFormData({...formData, screenshot: e.target.files?.[0] || null})}
                  className="hidden"
                  id="screenshot"
                  required
                />
                <label
                  htmlFor="screenshot"
                  className="flex items-center justify-center gap-3 w-full px-4 py-6 bg-black border-2 border-dashed border-cyan-500/30 rounded-lg text-gray-400 hover:border-cyan-500 hover:text-cyan-400 cursor-pointer transition-all duration-300"
                >
                  <Image className="w-6 h-6" />
                  <span>
                    {formData.screenshot ? formData.screenshot.name : 'Cliquez pour uploader une image'}
                  </span>
                </label>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Formats acceptés: JPG, PNG, GIF. Max 10MB
              </p>
            </div>

            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
              <p className="text-sm text-gray-300">
                <span className="font-bold text-cyan-400">Note:</span> Vos résultats seront vérifiés par notre équipe.
                Assurez-vous que la capture d'écran est claire et montre bien le score final.
              </p>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-cyan-500 hover:bg-cyan-600 text-black font-bold rounded-lg transition-all duration-300 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              Soumettre le Résultat
            </button>
          </form>
        </div>

        <div className="mt-8 text-center text-gray-400">
          <p className="text-sm">
            En soumettant vos résultats, vous acceptez nos règles de fair-play et de vérification.
          </p>
        </div>
      </div>
    </div>
  );
}
