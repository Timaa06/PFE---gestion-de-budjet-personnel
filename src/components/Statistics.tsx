import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Transaction } from '../App';

type StatisticsProps = {
  transactions: Transaction[];
};

export function Statistics({ transactions }: StatisticsProps) {
  // Dépenses par catégorie
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

  const categoryData = Object.entries(expensesByCategory)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  // Revenus vs Dépenses
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = Math.abs(
    transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );

  const incomeVsExpenses = [
    { name: 'Revenus', value: totalIncome },
    { name: 'Dépenses', value: totalExpenses },
  ];

  // Évolution mensuelle (simulée pour les 6 derniers mois)
  const monthlyData = [
    { month: 'Juin', revenus: 3200, dépenses: 2100 },
    { month: 'Juillet', revenus: 3500, dépenses: 2400 },
    { month: 'Août', revenus: 3100, dépenses: 2800 },
    { month: 'Sept', revenus: 3800, dépenses: 2200 },
    { month: 'Oct', revenus: 3600, dépenses: 2500 },
    { month: 'Nov', revenus: totalIncome, dépenses: totalExpenses },
  ];

  const COLORS = ['#1e293b', '#475569', '#64748b', '#94a3b8', '#cbd5e1', '#e2e8f0'];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Statistiques</h2>
        <p className="text-slate-600">Analyse détaillée de vos finances</p>
      </div>

      {/* Cartes récapitulatives */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Revenus totaux</div>
          <div className="text-slate-900">{totalIncome.toFixed(2)} €</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Dépenses totales</div>
          <div className="text-slate-900">{totalExpenses.toFixed(2)} €</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Taux d'épargne</div>
          <div className="text-slate-900">
            {totalIncome > 0 ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(1) : 0}%
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dépenses par catégorie */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-6">Dépenses par catégorie</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value.toFixed(2)} €`} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Revenus vs Dépenses */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-6">Revenus vs Dépenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={incomeVsExpenses}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip formatter={(value: number) => `${value.toFixed(2)} €`} />
              <Bar dataKey="value" fill="#1e293b" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Évolution mensuelle */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 lg:col-span-2">
          <h3 className="text-slate-900 mb-6">Évolution mensuelle</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip formatter={(value: number) => `${value.toFixed(2)} €`} />
              <Legend />
              <Line type="monotone" dataKey="revenus" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="dépenses" stroke="#ef4444" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top dépenses par catégorie */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 lg:col-span-2">
          <h3 className="text-slate-900 mb-6">Détail des dépenses par catégorie</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis type="number" stroke="#64748b" />
              <YAxis dataKey="name" type="category" stroke="#64748b" width={120} />
              <Tooltip formatter={(value: number) => `${value.toFixed(2)} €`} />
              <Bar dataKey="value" fill="#1e293b" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
