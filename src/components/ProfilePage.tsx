import { User, Mail, Lock, Bell, Palette, Download, Trash2, Save } from 'lucide-react';

export function ProfilePage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Profil</h2>
        <p className="text-slate-600">Gérez vos informations personnelles et préférences</p>
      </div>

      {/* Informations personnelles */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-start gap-6 mb-6">
          <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center text-slate-600">
            <User className="w-12 h-12" />
          </div>
          <div className="flex-1">
            <h3 className="text-slate-900 mb-2">Photo de profil</h3>
            <p className="text-slate-600 text-sm mb-4">Format JPG ou PNG. Taille maximale de 2MB.</p>
            <div className="flex gap-3">
              <button className="px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors">
                Changer la photo
              </button>
              <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                Supprimer
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6">
          <h3 className="text-slate-900 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Informations personnelles
          </h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-slate-700 mb-2">
                  Prénom
                </label>
                <input
                  type="text"
                  id="firstName"
                  defaultValue="Jean"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-slate-700 mb-2">
                  Nom
                </label>
                <input
                  type="text"
                  id="lastName"
                  defaultValue="Dupont"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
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
                defaultValue="jean.dupont@exemple.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-slate-700 mb-2">
                Téléphone
              </label>
              <input
                type="tel"
                id="phone"
                defaultValue="+33 6 12 34 56 78"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
              />
            </div>

            <button
              type="button"
              className="flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors"
            >
              <Save className="w-5 h-5" />
              <span>Enregistrer les modifications</span>
            </button>
          </form>
        </div>
      </div>

      {/* Sécurité */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-slate-900 mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Sécurité
        </h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-slate-700 mb-2">
              Mot de passe actuel
            </label>
            <input
              type="password"
              id="currentPassword"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="newPassword" className="block text-slate-700 mb-2">
                Nouveau mot de passe
              </label>
              <input
                type="password"
                id="newPassword"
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
          </div>
          <button className="px-6 py-3 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors">
            Modifier le mot de passe
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-slate-900 mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notifications
        </h3>
        <div className="space-y-4">
          {[
            { id: 'email-transactions', label: 'Nouvelles transactions', checked: true },
            { id: 'email-goals', label: 'Objectifs atteints', checked: true },
            { id: 'email-budget', label: 'Alertes de budget', checked: false },
            { id: 'email-weekly', label: 'Résumé hebdomadaire', checked: true },
            { id: 'email-monthly', label: 'Rapport mensuel', checked: true },
          ].map((item) => (
            <label key={item.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 cursor-pointer">
              <span className="text-slate-700">{item.label}</span>
              <input
                type="checkbox"
                defaultChecked={item.checked}
                className="w-5 h-5 rounded border-slate-300"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Préférences */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-slate-900 mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Préférences
        </h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="currency" className="block text-slate-700 mb-2">
              Devise
            </label>
            <select
              id="currency"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            >
              <option value="EUR">EUR - Euro (€)</option>
              <option value="USD">USD - Dollar américain ($)</option>
              <option value="GBP">GBP - Livre sterling (£)</option>
              <option value="CHF">CHF - Franc suisse (CHF)</option>
            </select>
          </div>

          <div>
            <label htmlFor="language" className="block text-slate-700 mb-2">
              Langue
            </label>
            <select
              id="language"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            >
              <option value="fr">Français</option>
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
            </select>
          </div>

          <div>
            <label htmlFor="dateFormat" className="block text-slate-700 mb-2">
              Format de date
            </label>
            <select
              id="dateFormat"
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
            >
              <option value="dd/mm/yyyy">JJ/MM/AAAA</option>
              <option value="mm/dd/yyyy">MM/JJ/AAAA</option>
              <option value="yyyy-mm-dd">AAAA-MM-JJ</option>
            </select>
          </div>
        </div>
      </div>

      {/* Export de données */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="text-slate-900 mb-4 flex items-center gap-2">
          <Download className="w-5 h-5" />
          Export de données
        </h3>
        <p className="text-slate-600 mb-4">Téléchargez toutes vos données au format CSV ou PDF.</p>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            Exporter en CSV
          </button>
          <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
            Exporter en PDF
          </button>
        </div>
      </div>

      {/* Zone dangereuse */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-red-900 mb-2 flex items-center gap-2">
          <Trash2 className="w-5 h-5" />
          Zone dangereuse
        </h3>
        <p className="text-red-700 mb-4">
          Une fois supprimé, votre compte et toutes vos données seront définitivement perdus.
        </p>
        <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
          Supprimer mon compte
        </button>
      </div>
    </div>
  );
}
