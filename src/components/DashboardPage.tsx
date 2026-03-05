import { TrendingUp, TrendingDown, Wallet, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Tableau de bord</h2>
        <p className="text-slate-600">Vue d'ensemble de votre budget</p>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Solde actuel</span>
            <div className="w-10 h-10 bg-slate-100 rounded-lg flex items-center justify-center">
              <Wallet className="w-5 h-5 text-slate-700" />
            </div>
          </div>
          <div className="text-slate-900">2 324,50 €</div>
          <div className="flex items-center gap-1 mt-2 text-green-600 text-sm">
            <ArrowUpRight className="w-4 h-4" />
            <span>+12,5% ce mois-ci</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Revenus</span>
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-slate-900">4 000,00 €</div>
          <div className="flex items-center gap-1 mt-2 text-green-600 text-sm">
            <span>+2 transactions</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Dépenses</span>
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <div className="text-slate-900">1 675,50 €</div>
          <div className="flex items-center gap-1 mt-2 text-red-600 text-sm">
            <ArrowDownRight className="w-4 h-4" />
            <span>5 transactions</span>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Objectifs</span>
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-slate-900">67%</div>
          <div className="flex items-center gap-1 mt-2 text-slate-600 text-sm">
            <span>Progression moyenne</span>
          </div>
        </div>
      </div>

      {/* Grille de contenu */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transactions récentes */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Transactions récentes</h3>
          <div className="space-y-3">
            {[
              { date: '15 Nov 2025', desc: 'Salaire mensuel', amount: '+3 500,00 €', type: 'income' },
              { date: '14 Nov 2025', desc: 'Courses Carrefour', amount: '-125,50 €', type: 'expense' },
              { date: '12 Nov 2025', desc: 'Restaurant La Brasserie', amount: '-45,00 €', type: 'expense' },
              { date: '10 Nov 2025', desc: 'Loyer appartement', amount: '-950,00 €', type: 'expense' },
              { date: '08 Nov 2025', desc: 'Freelance projet web', amount: '+500,00 €', type: 'income' },
            ].map((transaction, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                <div className="flex-1">
                  <div className="text-slate-900">{transaction.desc}</div>
                  <div className="text-slate-500 text-sm">{transaction.date}</div>
                </div>
                <div className={transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}>
                  {transaction.amount}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top catégories de dépenses */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Principales dépenses</h3>
          <div className="space-y-4">
            {[
              { category: 'Logement', amount: 950, percent: 57 },
              { category: 'Alimentation', amount: 325, percent: 19 },
              { category: 'Transport', amount: 180, percent: 11 },
              { category: 'Restaurants', amount: 145, percent: 9 },
              { category: 'Loisirs', amount: 75, percent: 4 },
            ].map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-700">{item.category}</span>
                  <span className="text-slate-900">{item.amount},00 €</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-slate-700 h-2 rounded-full"
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Graphique revenus vs dépenses */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Évolution mensuelle</h3>
          <div className="h-64 flex items-end justify-between gap-4">
            {[
              { month: 'Jun', income: 3200, expense: 2100 },
              { month: 'Jul', income: 3500, expense: 2400 },
              { month: 'Aoû', income: 3100, expense: 2800 },
              { month: 'Sep', income: 3800, expense: 2200 },
              { month: 'Oct', income: 3600, expense: 2500 },
              { month: 'Nov', income: 4000, expense: 1675 },
            ].map((item, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col gap-1">
                  <div
                    className="w-full bg-green-500 rounded-t"
                    style={{ height: `${(item.income / 4000) * 200}px` }}
                  />
                  <div
                    className="w-full bg-red-500 rounded-b"
                    style={{ height: `${(item.expense / 4000) * 200}px` }}
                  />
                </div>
                <span className="text-slate-600 text-xs">{item.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <span className="text-slate-600 text-sm">Revenus</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <span className="text-slate-600 text-sm">Dépenses</span>
            </div>
          </div>
        </div>

        {/* Objectifs en cours */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Objectifs en cours</h3>
          <div className="space-y-4">
            {[
              { name: "Vacances d'été", current: 850, target: 2000, percent: 42 },
              { name: "Fonds d'urgence", current: 3200, target: 5000, percent: 64 },
              { name: 'Nouveau MacBook', current: 1200, target: 1500, percent: 80 },
            ].map((goal, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-700">{goal.name}</span>
                  <span className="text-slate-600 text-sm">{goal.percent}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 mb-1">
                  <div
                    className="bg-slate-700 h-2 rounded-full"
                    style={{ width: `${goal.percent}%` }}
                  />
                </div>
                <div className="text-slate-500 text-sm">
                  {goal.current} € / {goal.target} €
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
