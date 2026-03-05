import { TrendingUp, TrendingDown, Calendar, PieChart as PieChartIcon } from 'lucide-react';

export function StatisticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Statistiques</h2>
        <p className="text-slate-600">Analyse détaillée de vos finances</p>
      </div>

      {/* Période de sélection */}
      <div className="flex items-center gap-4">
        <span className="text-slate-700">Période :</span>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            7 jours
          </button>
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            30 jours
          </button>
          <button className="px-4 py-2 bg-slate-800 text-white rounded-lg">
            6 mois
          </button>
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            1 an
          </button>
        </div>
      </div>

      {/* Cartes récapitulatives */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Revenus totaux</div>
          <div className="text-slate-900 mb-2">22 100,00 €</div>
          <div className="flex items-center gap-1 text-green-600 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+8,2% vs période précédente</span>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Dépenses totales</div>
          <div className="text-slate-900 mb-2">14 567,50 €</div>
          <div className="flex items-center gap-1 text-red-600 text-sm">
            <TrendingDown className="w-4 h-4" />
            <span>-3,5% vs période précédente</span>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Taux d'épargne</div>
          <div className="text-slate-900 mb-2">34,1%</div>
          <div className="flex items-center gap-1 text-green-600 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+5,3% vs période précédente</span>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Solde net</div>
          <div className="text-slate-900 mb-2">7 532,50 €</div>
          <div className="flex items-center gap-1 text-green-600 text-sm">
            <TrendingUp className="w-4 h-4" />
            <span>+15,7% vs période précédente</span>
          </div>
        </div>
      </div>

      {/* Graphiques principaux */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Évolution mensuelle */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-slate-900">Évolution mensuelle</h3>
            <Calendar className="w-5 h-5 text-slate-400" />
          </div>
          <div className="h-80 flex items-end justify-between gap-2">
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
                  <div className="relative group">
                    <div
                      className="w-full bg-green-500 rounded-t hover:bg-green-600 transition-colors cursor-pointer"
                      style={{ height: `${(item.income / 4000) * 280}px` }}
                    />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {item.income}€
                    </div>
                  </div>
                  <div className="relative group">
                    <div
                      className="w-full bg-red-500 rounded-b hover:bg-red-600 transition-colors cursor-pointer"
                      style={{ height: `${(item.expense / 4000) * 280}px` }}
                    />
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {item.expense}€
                    </div>
                  </div>
                </div>
                <span className="text-slate-600 text-xs mt-2">{item.month}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6 pt-4 border-t border-slate-100">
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

        {/* Dépenses par catégorie */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-slate-900">Dépenses par catégorie</h3>
            <PieChartIcon className="w-5 h-5 text-slate-400" />
          </div>
          <div className="flex items-center justify-center mb-6">
            <div className="relative w-64 h-64">
              {/* Graphique circulaire simplifié */}
              <svg viewBox="0 0 100 100" className="transform -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="20" strokeDasharray="57 251" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#475569" strokeWidth="20" strokeDasharray="19 251" strokeDashoffset="-57" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#64748b" strokeWidth="20" strokeDasharray="11 251" strokeDashoffset="-76" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#94a3b8" strokeWidth="20" strokeDasharray="9 251" strokeDashoffset="-87" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="#cbd5e1" strokeWidth="20" strokeDasharray="4 251" strokeDashoffset="-96" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-slate-900">14 567 €</div>
                <div className="text-slate-600 text-sm">Total</div>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { category: 'Logement', amount: 5700, percent: 39, color: 'bg-slate-800' },
              { category: 'Alimentation', amount: 1950, percent: 13, color: 'bg-slate-600' },
              { category: 'Transport', amount: 1080, percent: 7, color: 'bg-slate-500' },
              { category: 'Restaurants', amount: 870, percent: 6, color: 'bg-slate-400' },
              { category: 'Loisirs', amount: 450, percent: 3, color: 'bg-slate-300' },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${item.color}`} />
                  <span className="text-slate-700">{item.category}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-slate-600 text-sm">{item.percent}%</span>
                  <span className="text-slate-900 w-24 text-right">{item.amount} €</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Comparaison revenus/dépenses */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-6">Revenus vs Dépenses</h3>
          <div className="space-y-8">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-700">Revenus</span>
                <span className="text-green-600">22 100,00 €</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-4">
                <div className="bg-green-500 h-4 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-700">Dépenses</span>
                <span className="text-red-600">14 567,50 €</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-4">
                <div className="bg-red-500 h-4 rounded-full" style={{ width: '66%' }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-slate-700">Épargne</span>
                <span className="text-slate-900">7 532,50 €</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-4">
                <div className="bg-slate-700 h-4 rounded-full" style={{ width: '34%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Top transactions */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-6">Plus grosses dépenses</h3>
          <div className="space-y-4">
            {[
              { desc: 'Loyer Novembre', date: '01 Nov', amount: -950 },
              { desc: 'Assurance auto', date: '05 Nov', amount: -380 },
              { desc: 'Courses Carrefour', date: '14 Nov', amount: -225 },
              { desc: 'Électricité', date: '08 Nov', amount: -155 },
              { desc: 'Restaurant anniversaire', date: '18 Nov', amount: -125 },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50">
                <div>
                  <div className="text-slate-900">{item.desc}</div>
                  <div className="text-slate-500 text-sm">{item.date}</div>
                </div>
                <div className="text-red-600">{item.amount},00 €</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
