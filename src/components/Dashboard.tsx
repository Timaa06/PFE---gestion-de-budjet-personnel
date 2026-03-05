import { TrendingUp, TrendingDown, Wallet, Target } from 'lucide-react';
import type { Transaction, Goal } from '../App';

type DashboardProps = {
  transactions: Transaction[];
  goals: Goal[];
};

export function Dashboard({ transactions, goals }: DashboardProps) {
  // Calculs
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpenses = Math.abs(
    transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0)
  );
  
  const balance = totalIncome - totalExpenses;
  
  const goalsProgress = goals.reduce((sum, g) => sum + (g.currentAmount / g.targetAmount) * 100, 0) / goals.length;

  // Transactions récentes (5 dernières)
  const recentTransactions = transactions.slice(0, 5);

  // Dépenses par catégorie
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
      return acc;
    }, {} as Record<string, number>);

  const topCategories = Object.entries(expensesByCategory)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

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
          <div className="text-slate-900">{balance.toFixed(2)} €</div>
          <p className="text-slate-500 text-sm mt-1">Ce mois-ci</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Revenus</span>
            <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <div className="text-slate-900">{totalIncome.toFixed(2)} €</div>
          <p className="text-green-600 text-sm mt-1">+{transactions.filter(t => t.type === 'income').length} transactions</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Dépenses</span>
            <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <div className="text-slate-900">{totalExpenses.toFixed(2)} €</div>
          <p className="text-red-600 text-sm mt-1">{transactions.filter(t => t.type === 'expense').length} transactions</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-slate-600">Objectifs</span>
            <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-slate-900">{goalsProgress.toFixed(0)}%</div>
          <p className="text-slate-500 text-sm mt-1">Progression moyenne</p>
        </div>
      </div>

      {/* Grille de contenu */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Transactions récentes */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Transactions récentes</h3>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                <div className="flex-1">
                  <div className="text-slate-900">{transaction.description}</div>
                  <div className="text-slate-500 text-sm">{new Date(transaction.date).toLocaleDateString('fr-FR')}</div>
                </div>
                <div className={`${transaction.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                  {transaction.type === 'income' ? '+' : ''}{transaction.amount.toFixed(2)} €
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top catégories de dépenses */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <h3 className="text-slate-900 mb-4">Principales dépenses</h3>
          <div className="space-y-4">
            {topCategories.map(([category, amount]) => (
              <div key={category}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-700">{category}</span>
                  <span className="text-slate-900">{amount.toFixed(2)} €</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div
                    className="bg-slate-700 h-2 rounded-full"
                    style={{ width: `${(amount / totalExpenses) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
