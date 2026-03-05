import { ArrowLeft, Save } from 'lucide-react';
import type { Page } from '../App';

type AddTransactionPageProps = {
  onNavigate: (page: Page) => void;
};

export function AddTransactionPage({ onNavigate }: AddTransactionPageProps) {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => onNavigate('transactions')}
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-slate-900 mb-1">Nouvelle transaction</h2>
          <p className="text-slate-600">Ajouter une dépense ou un revenu</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <form className="space-y-6">
          {/* Type de transaction */}
          <div>
            <label className="block text-slate-700 mb-3">Type de transaction</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="py-4 px-6 rounded-lg border-2 border-slate-800 bg-slate-800 text-white transition-colors"
              >
                <div className="flex flex-col items-center gap-2">
                  <span>💸</span>
                  <span>Dépense</span>
                </div>
              </button>
              <button
                type="button"
                className="py-4 px-6 rounded-lg border-2 border-slate-200 text-slate-700 hover:border-slate-300 transition-colors"
              >
                <div className="flex flex-col items-center gap-2">
                  <span>💰</span>
                  <span>Revenu</span>
                </div>
              </button>
            </div>
          </div>

          {/* Montant */}
          <div>
            <label htmlFor="amount" className="block text-slate-700 mb-3">
              Montant
            </label>
            <div className="relative">
              <input
                type="number"
                id="amount"
                step="0.01"
                placeholder="0.00"
                className="w-full px-4 py-4 pr-12 text-2xl rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-2xl text-slate-400">€</span>
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-slate-700 mb-3">
              Description
            </label>
            <input
              type="text"
              id="description"
              placeholder="Ex: Courses du mois, Restaurant, Salaire..."
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            />
          </div>

          {/* Catégorie */}
          <div>
            <label htmlFor="category" className="block text-slate-700 mb-3">
              Catégorie
            </label>
            <select
              id="category"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            >
              <option value="">Sélectionner une catégorie</option>
              <optgroup label="Dépenses">
                <option value="logement">🏠 Logement</option>
                <option value="alimentation">🛒 Alimentation</option>
                <option value="transport">🚗 Transport</option>
                <option value="restaurants">🍽️ Restaurants</option>
                <option value="factures">📄 Factures</option>
                <option value="loisirs">🎮 Loisirs</option>
                <option value="sante">💊 Santé</option>
                <option value="shopping">🛍️ Shopping</option>
                <option value="autres">📦 Autres</option>
              </optgroup>
            </select>
          </div>

          {/* Date */}
          <div>
            <label htmlFor="date" className="block text-slate-700 mb-3">
              Date
            </label>
            <input
              type="date"
              id="date"
              defaultValue={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            />
          </div>

          {/* Notes (optionnel) */}
          <div>
            <label htmlFor="notes" className="block text-slate-700 mb-3">
              Notes <span className="text-slate-400 text-sm">(optionnel)</span>
            </label>
            <textarea
              id="notes"
              rows={4}
              placeholder="Ajouter des détails supplémentaires..."
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent resize-none"
            />
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={() => onNavigate('transactions')}
              className="flex-1 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              <span>Enregistrer</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
