import { UserPlus } from 'lucide-react';
import type { Page } from '../App';

type RegisterPageProps = {
  onNavigate: (page: Page) => void;
};

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          {/* Logo et titre */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-white text-2xl">₿</span>
            </div>
            <h1 className="text-slate-900 mb-2">Créer un compte</h1>
            <p className="text-slate-600 text-center">Commencez à gérer votre budget</p>
          </div>

          {/* Formulaire */}
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-slate-700 mb-2">
                  Prénom
                </label>
                <input
                  type="text"
                  id="firstName"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  placeholder="Jean"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-slate-700 mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  id="lastName"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  placeholder="Dupont"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-slate-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-slate-700 mb-2">
                Mot de passe
              </label>
              <input
                type="password"
                id="password"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-slate-700 mb-2">
                Confirmer le mot de passe
              </label>
              <input
                type="password"
                id="confirmPassword"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 mt-1 rounded border-slate-300" />
                <span className="text-slate-700 text-sm">
                  J'accepte les conditions d'utilisation et la politique de confidentialité
                </span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <UserPlus className="w-5 h-5" />
              <span>Créer mon compte</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-slate-600">Vous avez déjà un compte ? </span>
            <button
              onClick={() => onNavigate('login')}
              className="text-slate-900 hover:underline"
            >
              Se connecter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
