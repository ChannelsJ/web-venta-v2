"use client";

import { useState } from "react";
import {
  CheckCircle,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from "lucide-react";
import { athleteProfile } from "@/lib/mock-data";
import { useToast, ToastContainer } from "@/components/Toast";

export default function ContactoPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [messageText, setMessageText] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (name.trim().length < 2) {
      addToast("error", "El nombre debe tener al menos 2 caracteres");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      addToast("error", "Por favor ingresa un email válido");
      return;
    }

    if (messageText.trim().length < 10) {
      addToast("error", "El mensaje debe tener al menos 10 caracteres");
      return;
    }

    setIsSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message: messageText }),
      });

      const data = await res.json();

      if (!res.ok) {
        addToast("error", data.error || "Error al enviar el mensaje");
        return;
      }

      addToast("success", data.message || "¡Mensaje enviado correctamente!");
      setName("");
      setEmail("");
      setSubject("");
      setMessageText("");
    } catch {
      addToast("error", "Error de conexión. Intenta nuevamente.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <MessageCircle className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Contacto</h1>
          </div>
          <p className="text-blue-200">
            Conecta con {athleteProfile.name}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="bg-gradient-to-r from-primary to-accent p-8 text-center text-white">
                <div className="w-24 h-24 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl font-bold backdrop-blur-sm">
                  {athleteProfile.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <h2 className="text-xl font-bold">{athleteProfile.name}</h2>
                <p className="text-blue-100 text-sm mt-1">
                  Triatleta | {athleteProfile.location}
                </p>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3 text-sm">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Email</p>
                    <a
                      href={`mailto:${athleteProfile.email}`}
                      className="text-gray-800 font-medium hover:text-primary transition-colors"
                    >
                      {athleteProfile.email}
                    </a>
                  </div>
                </div>

                {athleteProfile.phone && (
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs">Teléfono</p>
                      <a
                        href={`tel:${athleteProfile.phone}`}
                        className="text-gray-800 font-medium hover:text-primary transition-colors"
                      >
                        {athleteProfile.phone}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3 text-sm">
                  <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs">Ubicación</p>
                    <p className="text-gray-800 font-medium">
                      {athleteProfile.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Redes Sociales</h3>
              <div className="space-y-3">
                {athleteProfile.socialMedia.instagram && (
                  <a
                    href={athleteProfile.socialMedia.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-pink-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center">
                      <Instagram className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">
                        Instagram
                      </p>
                      <p className="text-xs text-gray-400">
                        @carlosmendoza_tri
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-pink-500 transition-colors" />
                  </a>
                )}

                {athleteProfile.socialMedia.facebook && (
                  <a
                    href={athleteProfile.socialMedia.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                      <Facebook className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">
                        Facebook
                      </p>
                      <p className="text-xs text-gray-400">
                        Carlos Mendoza Tri
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-blue-500 transition-colors" />
                  </a>
                )}

                {athleteProfile.socialMedia.youtube && (
                  <a
                    href={athleteProfile.socialMedia.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
                      <Youtube className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">
                        YouTube
                      </p>
                      <p className="text-xs text-gray-400">
                        Carlos Mendoza Tri
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-red-500 transition-colors" />
                  </a>
                )}

                {athleteProfile.socialMedia.strava && (
                  <a
                    href={athleteProfile.socialMedia.strava}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-strava rounded-xl flex items-center justify-center">
                      <svg
                        className="w-5 h-5 text-white"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 text-sm">
                        Strava
                      </p>
                      <p className="text-xs text-gray-400">
                        Seguir actividades
                      </p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-300 group-hover:text-orange-500 transition-colors" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Enviar Mensaje
              </h2>
              <p className="text-gray-500 mb-6">
                ¿Tienes alguna pregunta, propuesta de patrocinio o simplemente
                quieres enviar palabras de aliento? ¡Escríbeme!
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@email.com"
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Asunto
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                  >
                    <option value="">Selecciona un asunto</option>
                    <option value="patrocinio">Propuesta de Patrocinio</option>
                    <option value="colaboracion">Colaboración</option>
                    <option value="prensa">Prensa / Entrevista</option>
                    <option value="entrenamiento">Consulta de Entrenamiento</option>
                    <option value="apoyo">Palabras de Aliento</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mensaje *
                  </label>
                  <textarea
                    required
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Escribe tu mensaje aquí..."
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className={`inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${
                    isSending
                      ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                      : "bg-primary text-white hover:bg-primary-dark hover:shadow-lg"
                  }`}
                >
                  {isSending ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensaje
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* FAQ */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mt-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Preguntas Frecuentes
              </h3>
              <div className="space-y-4">
                {[
                  {
                    q: "¿Aceptas propuestas de patrocinio?",
                    a: "¡Sí! Estoy abierto a colaboraciones y patrocinios. Envíame un mensaje con tu propuesta y la revisaré con gusto.",
                  },
                  {
                    q: "¿Puedo entrenar contigo?",
                    a: "De vez en cuando organizo entrenamientos grupales. Sígueme en redes sociales para enterarte de las próximas sesiones.",
                  },
                  {
                    q: "¿Cómo puedo seguir tus carreras en vivo?",
                    a: "Publico actualizaciones en vivo en Instagram Stories durante las carreras. También puedes seguir mi actividad en Strava.",
                  },
                ].map(({ q, a }, i) => (
                  <div key={i} className="border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <p className="font-semibold text-gray-800 text-sm mb-1">{q}</p>
                    <p className="text-sm text-gray-500">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
