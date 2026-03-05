import { useState } from 'react';
import { Plus, Pencil, Trash2, X, TrendingUp } from 'lucide-react';
import type { Goal } from '../App';

type GoalsProps = {
  goals: Goal[];
  onAdd: (goal: Omit<Goal, 'id'>) => void;
  onUpdate: (id: string, goal: Omit<Goal, 'id'>) => void;
  onDelete: (id: string) => void;
};

export function Goals({ goals, onAdd, onUpdate, onDelete }: GoalsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    currentAmount: '',
    deadline: '',
    category: '',
  });

  const categories = ['Épargne', 'Loisirs', 'Équipement', 'Voyage', 'Éducation', 'Santé', 'Immobilier', 'Autre'];

  const resetForm = () => {
    setFormData({
      name: '',
      targetAmount: '',
      currentAmount: '',
      deadline: '',
      category: '',
    });
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const goal = {
      name: formData.name,
      targetAmount: parseFloat(formData.targetAmount),
      currentAmount: parseFloat(formData.currentAmount),
      deadline: formData.deadline,
      category: formData.category,
    };

    if (editingId) {
      onUpdate(editingId, goal);
    } else {
      onAdd(goal);
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleEdit = (goal: Goal) => {
    setEditingId(goal.id);
    setFormData({
      name: goal.name,
      targetAmount: goal.targetAmount.toString(),
      currentAmount: goal.currentAmount.toString(),
      deadline: goal.deadline,
      category: goal.category,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet objectif ?')) {
      onDelete(id);
    }
  };

  const handleAddFunds = (id: string, currentAmount: number) => {
    const amount = prompt('Montant à ajouter (€) :');
    if (amount && !isNaN(parseFloat(amount))) {
      const goal = goals.find(g => g.id === id);
      if (goal) {
        onUpdate(id, {
          ...goal,
          currentAmount: currentAmount + parseFloat(amount),
        });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-1">Objectifs financiers</h2>
          <p className="text-slate-600">{goals.length} objectifs en cours</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          <span>Nouvel objectif</span>
        </button>
      </div>

      {/* Grille d'objectifs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          const remaining = goal.targetAmount - goal.currentAmount;
          const daysRemaining = Math.ceil(
            (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
          );

          return (
            <div key={goal.id} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-slate-900 mb-1">{goal.name}</h3>
                  <span className="inline-flex px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-700">
                    {goal.category}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button
                    onClick={() => handleEdit(goal)}
                    className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(goal.id)}
                    className="p-2 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-600 text-sm">Progression</span>
                    <span className="text-slate-900">{progress.toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-3">
                    <div
                      className="bg-slate-700 h-3 rounded-full transition-all"
                      style={{ width: `${Math.min(progress, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-slate-600 text-sm mb-1">Actuel</div>
                    <div className="text-slate-900">{goal.currentAmount.toFixed(2)} €</div>
                  </div>
                  <div>
                    <div className="text-slate-600 text-sm mb-1">Objectif</div>
                    <div className="text-slate-900">{goal.targetAmount.toFixed(2)} €</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between text-sm mb-3">
                    <span className="text-slate-600">Reste à économiser</span>
                    <span className="text-slate-900">{remaining.toFixed(2)} €</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-slate-600">Échéance</span>
                    <span className={daysRemaining < 30 ? 'text-red-600' : 'text-slate-900'}>
                      {daysRemaining > 0 ? `${daysRemaining} jours` : 'Expiré'}
                    </span>
                  </div>
                  <button
                    onClick={() => handleAddFunds(goal.id, goal.currentAmount)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                  >
                    <TrendingUp className="w-4 h-4" />
                    <span>Ajouter des fonds</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal d'ajout/édition */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-slate-900">
                {editingId ? 'Modifier l\'objectif' : 'Nouvel objectif'}
              </h3>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-slate-700 mb-2">Nom de l'objectif</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  placeholder="Ex: Vacances d'été"
                  required
                />
              </div>

              <div>
                <label htmlFor="category" className="block text-slate-700 mb-2">Catégorie</label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  required
                >
                  <option value="">Sélectionner une catégorie</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="currentAmount" className="block text-slate-700 mb-2">Montant actuel (€)</label>
                  <input
                    type="number"
                    id="currentAmount"
                    step="0.01"
                    value={formData.currentAmount}
                    onChange={(e) => setFormData({ ...formData, currentAmount: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                    placeholder="0.00"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="targetAmount" className="block text-slate-700 mb-2">Objectif (€)</label>
                  <input
                    type="number"
                    id="targetAmount"
                    step="0.01"
                    value={formData.targetAmount}
                    onChange={(e) => setFormData({ ...formData, targetAmount: e.target.value })}
                    className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                    placeholder="0.00"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="deadline" className="block text-slate-700 mb-2">Date limite</label>
                <input
                  type="date"
                  id="deadline"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  required
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
                >
                  {editingId ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
