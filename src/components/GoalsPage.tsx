import { Plus, TrendingUp, Calendar, Target as TargetIcon } from 'lucide-react';

export function GoalsPage() {
  const goals = [
    { 
      id: 1, 
      name: "Vacances d'été 2026", 
      category: 'Loisirs',
      current: 850, 
      target: 2000, 
      percent: 42,
      deadline: '30 Juin 2026',
      daysLeft: 223
    },
    { 
      id: 2, 
      name: "Fonds d'urgence", 
      category: 'Épargne',
      current: 3200, 
      target: 5000, 
      percent: 64,
      deadline: '31 Déc 2026',
      daysLeft: 407
    },
    { 
      id: 3, 
      name: 'Nouveau MacBook Pro', 
      category: 'Équipement',
      current: 1200, 
      target: 1500, 
      percent: 80,
      deadline: '31 Mars 2026',
      daysLeft: 132
    },
    { 
      id: 4, 
      name: 'Cours de langue', 
      category: 'Éducation',
      current: 200, 
      target: 800, 
      percent: 25,
      deadline: '30 Sept 2026',
      daysLeft: 315
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-slate-900 mb-1">Objectifs financiers</h2>
          <p className="text-slate-600">{goals.length} objectifs en cours</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors">
          <Plus className="w-5 h-5" />
          <span>Nouvel objectif</span>
        </button>
      </div>

      {/* Statistiques globales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Total économisé</div>
          <div className="text-slate-900">5 450,00 €</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Objectif total</div>
          <div className="text-slate-900">9 300,00 €</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="text-slate-600 mb-2">Progression globale</div>
          <div className="text-slate-900">58,6%</div>
        </div>
      </div>

      {/* Grille d'objectifs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {goals.map((goal) => (
          <div key={goal.id} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-slate-900 mb-2">{goal.name}</h3>
                <span className="inline-flex px-3 py-1 rounded-full text-sm bg-slate-100 text-slate-700">
                  {goal.category}
                </span>
              </div>
              <button className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                <TargetIcon className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Barre de progression */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-600 text-sm">Progression</span>
                  <span className="text-slate-900">{goal.percent}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div
                    className="bg-slate-700 h-3 rounded-full transition-all"
                    style={{ width: `${goal.percent}%` }}
                  />
                </div>
              </div>

              {/* Montants */}
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="text-slate-600 text-sm mb-1">Actuel</div>
                  <div className="text-slate-900">{goal.current} €</div>
                </div>
                <div>
                  <div className="text-slate-600 text-sm mb-1">Objectif</div>
                  <div className="text-slate-900">{goal.target} €</div>
                </div>
                <div>
                  <div className="text-slate-600 text-sm mb-1">Restant</div>
                  <div className="text-slate-900">{goal.target - goal.current} €</div>
                </div>
              </div>

              {/* Informations supplémentaires */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-slate-600">
                    <Calendar className="w-4 h-4" />
                    <span>Échéance</span>
                  </div>
                  <span className={goal.daysLeft < 100 ? 'text-red-600' : 'text-slate-900'}>
                    {goal.deadline}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Temps restant</span>
                  <span className="text-slate-900">{goal.daysLeft} jours</span>
                </div>
              </div>

              {/* Actions */}
              <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors">
                <TrendingUp className="w-4 h-4" />
                <span>Ajouter des fonds</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Section conseils */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-6 text-white">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <TargetIcon className="w-6 h-6" />
          </div>
          <div>
            <h3 className="mb-2">💡 Conseil du jour</h3>
            <p className="text-slate-200 mb-4">
              Pour atteindre vos objectifs plus rapidement, essayez de mettre de côté 20% de vos revenus mensuels. 
              Avec votre revenu actuel, cela représente environ 800 € par mois.
            </p>
            <button className="px-4 py-2 bg-white text-slate-800 rounded-lg hover:bg-slate-100 transition-colors text-sm">
              En savoir plus
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
