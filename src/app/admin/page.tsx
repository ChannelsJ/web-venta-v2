"use client";

import { useState } from "react";
import {
  Calendar,
  Camera,
  Edit3,
  ExternalLink,
  Image,
  Instagram,
  Link2,
  Plus,
  Save,
  Settings,
  Trash2,
  Trophy,
  Upload,
  User,
  Youtube,
} from "lucide-react";
import { useToast, ToastContainer } from "@/components/Toast";

interface ProfileData {
  name: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  instagram: string;
  facebook: string;
  youtube: string;
  strava: string;
}

interface RaceFormData {
  name: string;
  date: string;
  location: string;
  type: string;
  distance: string;
  description: string;
  registrationUrl: string;
}

interface MediaFormData {
  type: string;
  url: string;
  title: string;
  description: string;
  category: string;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "races" | "media" | "settings">("profile");
  const { toasts, addToast, removeToast } = useToast();

  const [profile, setProfile] = useState<ProfileData>({
    name: "Carlos Mendoza",
    bio: "Triatleta apasionado con 5 años de experiencia...",
    location: "Santiago, Chile",
    email: "carlos@triatleta.com",
    phone: "+56 9 1234 5678",
    instagram: "https://instagram.com/carlosmendoza_tri",
    facebook: "https://facebook.com/carlosmendozatri",
    youtube: "https://youtube.com/@carlosmendozatri",
    strava: "https://strava.com/athletes/carlosmendoza",
  });

  const [newRace, setNewRace] = useState<RaceFormData>({
    name: "",
    date: "",
    location: "",
    type: "sprint",
    distance: "",
    description: "",
    registrationUrl: "",
  });

  const [newMedia, setNewMedia] = useState<MediaFormData>({
    type: "image",
    url: "",
    title: "",
    description: "",
    category: "training",
  });

  const [stravaClientId, setStravaClientId] = useState("");
  const [stravaClientSecret, setStravaClientSecret] = useState("");

  const handleSaveProfile = () => {
    addToast("success", "Perfil actualizado correctamente");
  };

  const handleAddRace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRace.name || !newRace.date || !newRace.location) {
      addToast("error", "Nombre, fecha y ubicación son obligatorios");
      return;
    }
    addToast("success", `Carrera "${newRace.name}" agregada al calendario`);
    setNewRace({ name: "", date: "", location: "", type: "sprint", distance: "", description: "", registrationUrl: "" });
  };

  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedia.url || !newMedia.title) {
      addToast("error", "URL y título son obligatorios");
      return;
    }
    addToast("success", `"${newMedia.title}" agregado a la galería`);
    setNewMedia({ type: "image", url: "", title: "", description: "", category: "training" });
  };

  const handleSaveSettings = () => {
    addToast("success", "Configuración guardada correctamente");
  };

  const tabs = [
    { id: "profile" as const, label: "Perfil", icon: User },
    { id: "races" as const, label: "Carreras", icon: Calendar },
    { id: "media" as const, label: "Galería", icon: Image },
    { id: "settings" as const, label: "Configuración", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Settings className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Panel de Administración</h1>
          </div>
          <p className="text-blue-200">
            Gestiona tu perfil, carreras y contenido multimedia
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeTab === id
                  ? "bg-primary text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Edit3 className="w-5 h-5 text-primary" />
              Editar Perfil
            </h2>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación</label>
                  <input
                    type="text"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Biografía</label>
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <hr className="border-gray-100" />

              <h3 className="font-semibold text-gray-700 flex items-center gap-2">
                <Link2 className="w-4 h-4" /> Redes Sociales
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Instagram className="w-4 h-4" /> Instagram
                  </label>
                  <input
                    type="url"
                    value={profile.instagram}
                    onChange={(e) => setProfile({ ...profile, instagram: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                    <Youtube className="w-4 h-4" /> YouTube
                  </label>
                  <input
                    type="url"
                    value={profile.youtube}
                    onChange={(e) => setProfile({ ...profile, youtube: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <button
                onClick={handleSaveProfile}
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
              >
                <Save className="w-5 h-5" />
                Guardar Perfil
              </button>
            </div>
          </div>
        )}

        {/* Races Tab */}
        {activeTab === "races" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Agregar Carrera
            </h2>

            <form onSubmit={handleAddRace} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre de la carrera *</label>
                  <input
                    type="text"
                    value={newRace.name}
                    onChange={(e) => setNewRace({ ...newRace, name: e.target.value })}
                    placeholder="Ej: Ironman 70.3 Coquimbo"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fecha *</label>
                  <input
                    type="date"
                    value={newRace.date}
                    onChange={(e) => setNewRace({ ...newRace, date: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Ubicación *</label>
                  <input
                    type="text"
                    value={newRace.location}
                    onChange={(e) => setNewRace({ ...newRace, location: e.target.value })}
                    placeholder="Ej: Coquimbo, Chile"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                  <select
                    value={newRace.type}
                    onChange={(e) => setNewRace({ ...newRace, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white"
                  >
                    <option value="sprint">Sprint</option>
                    <option value="olympic">Olímpico</option>
                    <option value="half-ironman">70.3 / Medio Ironman</option>
                    <option value="ironman">Ironman</option>
                    <option value="other">Otro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Distancias</label>
                  <input
                    type="text"
                    value={newRace.distance}
                    onChange={(e) => setNewRace({ ...newRace, distance: e.target.value })}
                    placeholder="Ej: 1.9km / 90km / 21.1km"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <textarea
                  value={newRace.description}
                  onChange={(e) => setNewRace({ ...newRace, description: e.target.value })}
                  placeholder="Describe la carrera..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL de inscripción</label>
                <input
                  type="url"
                  value={newRace.registrationUrl}
                  onChange={(e) => setNewRace({ ...newRace, registrationUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
              >
                <Plus className="w-5 h-5" />
                Agregar Carrera
              </button>
            </form>
          </div>
        )}

        {/* Media Tab */}
        {activeTab === "media" && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Camera className="w-5 h-5 text-primary" />
              Agregar Contenido Multimedia
            </h2>

            <form onSubmit={handleAddMedia} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de contenido</label>
                  <select
                    value={newMedia.type}
                    onChange={(e) => setNewMedia({ ...newMedia, type: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white"
                  >
                    <option value="image">Imagen / Foto</option>
                    <option value="video">Video</option>
                    <option value="youtube">Video de YouTube</option>
                    <option value="instagram">Publicación de Instagram</option>
                    <option value="facebook">Publicación de Facebook</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoría</label>
                  <select
                    value={newMedia.category}
                    onChange={(e) => setNewMedia({ ...newMedia, category: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white"
                  >
                    <option value="race">Carrera</option>
                    <option value="training">Entrenamiento</option>
                    <option value="lifestyle">Lifestyle</option>
                    <option value="event">Evento</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">URL del contenido *</label>
                <input
                  type="url"
                  value={newMedia.url}
                  onChange={(e) => setNewMedia({ ...newMedia, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título *</label>
                <input
                  type="text"
                  value={newMedia.title}
                  onChange={(e) => setNewMedia({ ...newMedia, title: e.target.value })}
                  placeholder="Ej: Cruzando la meta en Ironman"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción</label>
                <textarea
                  value={newMedia.description}
                  onChange={(e) => setNewMedia({ ...newMedia, description: e.target.value })}
                  placeholder="Describe el contenido..."
                  rows={2}
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
              >
                <Upload className="w-5 h-5" />
                Agregar a la Galería
              </button>
            </form>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Settings className="w-5 h-5 text-primary" />
                Integración con Strava
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Conecta tu cuenta de Strava para sincronizar automáticamente tus actividades.
                Obtén tus credenciales en{" "}
                <a href="https://www.strava.com/settings/api" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  strava.com/settings/api
                </a>
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client ID</label>
                  <input
                    type="text"
                    value={stravaClientId}
                    onChange={(e) => setStravaClientId(e.target.value)}
                    placeholder="Tu Strava Client ID"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Secret</label>
                  <input
                    type="password"
                    value={stravaClientSecret}
                    onChange={(e) => setStravaClientSecret(e.target.value)}
                    placeholder="Tu Strava Client Secret"
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <button
                onClick={handleSaveSettings}
                className="inline-flex items-center gap-2 bg-strava text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity"
              >
                <Save className="w-5 h-5" />
                Guardar y Conectar
              </button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Pasarela de Pago (Stripe)</h2>
              <p className="text-sm text-gray-500 mb-4">
                Configura Stripe para recibir donaciones reales. Obtén tus claves en{" "}
                <a href="https://dashboard.stripe.com/apikeys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  dashboard.stripe.com/apikeys
                </a>
              </p>
              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
                <p className="font-medium">Configuración vía variables de entorno</p>
                <p className="mt-1 text-blue-600">
                  Agrega <code className="bg-blue-100 px-1 rounded">STRIPE_SECRET_KEY</code> y{" "}
                  <code className="bg-blue-100 px-1 rounded">NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> a tu archivo <code className="bg-blue-100 px-1 rounded">.env.local</code>
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Email (SMTP)</h2>
              <p className="text-sm text-gray-500 mb-4">
                Configura el servicio SMTP para recibir mensajes del formulario de contacto.
              </p>
              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
                <p className="font-medium">Variables de entorno requeridas:</p>
                <ul className="mt-2 space-y-1 text-blue-600">
                  <li><code className="bg-blue-100 px-1 rounded">SMTP_HOST</code> — Servidor SMTP (ej: smtp.gmail.com)</li>
                  <li><code className="bg-blue-100 px-1 rounded">SMTP_PORT</code> — Puerto (ej: 587)</li>
                  <li><code className="bg-blue-100 px-1 rounded">SMTP_USER</code> — Usuario/email</li>
                  <li><code className="bg-blue-100 px-1 rounded">SMTP_PASS</code> — Contraseña o app password</li>
                  <li><code className="bg-blue-100 px-1 rounded">CONTACT_EMAIL</code> — Email de destino</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
