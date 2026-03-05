import { Search, Filter, Download, Pencil, Trash2 } from 'lucide-react';
import type { Page } from '../App';

type TransactionsPageProps = {
  onNavigate: (page: Page) => void;
};

export function TransactionsPage({ onNavigate }: TransactionsPageProps) {
  const transactions = [
    { id: 1, date: '15 Nov 2025', desc: 'Salaire mensuel', category: 'Salaire', amount: '+3 500,00 €', type: 'income' },
    { id: 2, date: '14 Nov 2025', desc: 'Courses Carrefour', category: 'Alimentation', amount: '-125,50 €', type: 'expense' },
    { id: 3, date: '12 Nov 2025', desc: 'Restaurant La Brasserie', category: 'Restaurants', amount: '-45,00 €', type: 'expense' },
    { id: 4, date: '10 Nov 2025', desc: 'Loyer appartement', category: 'Logement', amount: '-950,00 €', type: 'expense' },
    { id: 5, date: '08 Nov 2025', desc: 'Électricité EDF', category: 'Factures', amount: '-75,00 €', type: 'expense' },
    { id: 6, date: '08 Nov 2025', desc: 'Freelance projet web', category: 'Revenus divers', amount: '+500,00 €', type: 'income' },
    { id: 7, date: '05 Nov 2025', desc: 'Abonnement Spotify', category: 'Loisirs', amount: '-9,99 €', type: 'expense' },
    { id: 8, date: '03 Nov 2025', desc: 'Essence Total', category: 'Transport', amount: '-65,00 €', type: 'expense' },
    { id: 9, date: '01 Nov 2025', desc: 'Netflix', category: 'Loisirs', amount: '-13,49 €', type: 'expense' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-slate-900 mb-1">Transactions</h2>
          <p className="text-slate-600">{transactions.length} transactions enregistrées</p>
        </div>
        <button
          onClick={() => onNavigate('add-transaction')}
          className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
        >
          + Nouvelle transaction
        </button>
      </div>

      {/* Filtres et recherche */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Rechercher une transaction..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
              <Filter className="w-5 h-5" />
              <span>Filtrer</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
              <Download className="w-5 h-5" />
              <span className="hidden sm:inline">Exporter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Liste des transactions */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-slate-700">Date</th>
                <th className="px-6 py-3 text-left text-slate-700">Description</th>
                <th className="px-6 py-3 text-left text-slate-700">Catégorie</th>
                <th className="px-6 py-3 text-right text-slate-700">Montant</th>
                <th className="px-6 py-3 text-right text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                    {transaction.date}
                  </td>
                  <td className="px-6 py-4 text-slate-900">{transaction.desc}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-700 whitespace-nowrap">
                      {transaction.category}
                    </span>
                  </td>
                  <td className={`px-6 py-4 text-right whitespace-nowrap ${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-slate-600 text-sm">Affichage de 1 à 9 sur 9 transactions</p>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50" disabled>
            Précédent
          </button>
          <button className="px-4 py-2 bg-slate-800 text-white rounded-lg">1</button>
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors disabled:opacity-50" disabled>
            Suivant
          </button>
        </div>
      </div>
    </div>
  );
}
