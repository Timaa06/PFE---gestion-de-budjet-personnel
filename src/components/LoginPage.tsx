import { LogIn } from 'lucide-react';
import type { Page } from '../App';

type LoginPageProps = {
  onNavigate: (page: Page) => void;
};

export function LoginPage({ onNavigate }: LoginPageProps) {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          {/* Logo et titre */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 bg-slate-800 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-white text-2xl">₿</span>
            </div>
            <h1 className="text-slate-900 mb-2">Budget Manager</h1>
            <p className="text-slate-600 text-center">Connexion à votre compte</p>
          </div>

          {/* Formulaire */}
          <form className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-slate-700 mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                defaultValue="utilisateur@exemple.com"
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
                defaultValue="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300" />
                <span className="text-slate-700 text-sm">Se souvenir de moi</span>
              </label>
              <button type="button" className="text-slate-600 hover:text-slate-900 text-sm">
                Mot de passe oublié ?
              </button>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="w-full bg-slate-800 text-white py-3 rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-5 h-5" />
              <span>Se connecter</span>
            </button>
          </form>

          <div className="mt-6 text-center">
            <span className="text-slate-600">Pas encore de compte ? </span>
            <button
              onClick={() => onNavigate('register')}
              className="text-slate-900 hover:underline"
            >
              S'inscrire
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
