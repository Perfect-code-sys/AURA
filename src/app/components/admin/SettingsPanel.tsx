import { useState } from 'react';
import { Save, Phone, Mail, MapPin, Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

export function SettingsPanel() {
  const { language } = useLanguage();

  const [settings, setSettings] = useState({
    whatsappNumber: '+237676834013',

    email: 'contact@aura.com',
    address: '123 Rue de la Mode, Casablanca, Maroc',
    website: 'www.aura.com',
  });

  const handleSave = () => {
    localStorage.setItem('aura-settings', JSON.stringify(settings));
    alert(language === 'fr'
      ? 'Paramètres enregistrés avec succès!'
      : 'Settings saved successfully!');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="mb-6">
          {language === 'fr' ? 'Informations de Contact' : 'Contact Information'}
        </h3>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 mb-2 text-sm">
              <Phone className="w-4 h-4" />
              {language === 'fr' ? 'Numéro WhatsApp' : 'WhatsApp Number'}
            </label>
            <input
              type="tel"
              value={settings.whatsappNumber}
              onChange={(e) => setSettings({ ...settings, whatsappNumber: e.target.value })}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 mb-2 text-sm">
              <Mail className="w-4 h-4" />
              {language === 'fr' ? 'Email' : 'Email'}
            </label>
            <input
              type="email"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 mb-2 text-sm">
              <MapPin className="w-4 h-4" />
              {language === 'fr' ? 'Adresse' : 'Address'}
            </label>
            <input
              type="text"
              value={settings.address}
              onChange={(e) => setSettings({ ...settings, address: e.target.value })}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 mb-2 text-sm">
              <Globe className="w-4 h-4" />
              {language === 'fr' ? 'Site Web' : 'Website'}
            </label>
            <input
              type="text"
              value={settings.website}
              onChange={(e) => setSettings({ ...settings, website: e.target.value })}
              className="w-full px-4 py-2 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="mt-6 w-full flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:scale-105 transition-transform"
        >
          <Save className="w-5 h-5" />
          {language === 'fr' ? 'Enregistrer les Paramètres' : 'Save Settings'}
        </button>
      </div>

      {/* Security */}
      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="mb-4">
          {language === 'fr' ? 'Sécurité' : 'Security'}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {language === 'fr'
            ? 'Pour changer le mot de passe admin, modifiez la constante ADMIN_PASSWORD dans /src/app/contexts/AdminContext.tsx'
            : 'To change the admin password, modify the ADMIN_PASSWORD constant in /src/app/contexts/AdminContext.tsx'}
        </p>
        <div className="p-4 bg-secondary/50 rounded-lg">
          <p className="text-sm">
            <span className="text-muted-foreground">
              {language === 'fr' ? 'Mot de passe actuel:' : 'Current password:'}
            </span>
            {' '}
            <code className="px-2 py-1 bg-background rounded">admin123</code>
          </p>
        </div>
      </div>
    </div>
  );
}
