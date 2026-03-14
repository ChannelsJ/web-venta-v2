"use client";

import { useState } from "react";
import {
  CheckCircle,
  CreditCard,
  Gift,
  Heart,
  Shield,
  Star,
  Target,
  Trophy,
  Zap,
} from "lucide-react";
import { athleteProfile } from "@/lib/mock-data";
import { useToast, ToastContainer } from "@/components/Toast";
import AnimateOnScroll from "@/components/AnimateOnScroll";

const donationAmounts = [5000, 10000, 20000, 50000];

const supportTiers = [
  {
    name: "Supporter",
    price: "5.000",
    period: "único",
    icon: Heart,
    color: "from-blue-400 to-blue-600",
    features: [
      "Tu nombre en la página de agradecimiento",
      "Actualizaciones por email del progreso",
    ],
  },
  {
    name: "Fan",
    price: "10.000",
    period: "único",
    icon: Star,
    color: "from-accent to-primary",
    popular: true,
    features: [
      "Todo lo del nivel Supporter",
      "Mención en redes sociales",
      "Foto personalizada de agradecimiento",
    ],
  },
  {
    name: "Champion",
    price: "20.000",
    period: "único",
    icon: Trophy,
    color: "from-yellow-400 to-orange-500",
    features: [
      "Todo lo del nivel Fan",
      "Video personalizado de agradecimiento",
      "Tu logo/nombre en el jersey de carrera",
    ],
  },
  {
    name: "Ironman Sponsor",
    price: "50.000",
    period: "único",
    icon: Zap,
    color: "from-primary-dark to-primary",
    features: [
      "Todo lo del nivel Champion",
      "Sesión de entrenamiento virtual juntos",
      "Mención especial en videos de YouTube",
      "Acceso a grupo privado de WhatsApp",
    ],
  },
];

export default function ApoyoPage() {
  const [selectedAmount, setSelectedAmount] = useState(10000);
  const [customAmount, setCustomAmount] = useState("");
  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const { toasts, addToast, removeToast } = useToast();

  const handleDonate = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = customAmount ? parseInt(customAmount) : selectedAmount;

    if (!amount || amount < 1000) {
      addToast("error", "El monto mínimo de donación es $1.000 CLP");
      return;
    }

    if (amount > 10000000) {
      addToast("error", "El monto máximo por transacción es $10.000.000 CLP");
      return;
    }

    if (donorEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail)) {
      addToast("error", "Por favor ingresa un email válido");
      return;
    }

    setIsProcessing(true);

    try {
      const res = await fetch("/api/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          donorName,
          donorEmail,
          message,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        addToast("error", data.error || "Error al procesar la donación");
        return;
      }

      // If Stripe returns a checkout URL, redirect
      if (data.url) {
        window.location.href = data.url;
        return;
      }

      // Demo mode success
      addToast("success", data.message || "¡Gracias por tu apoyo!");
      setDonorName("");
      setDonorEmail("");
      setMessage("");
      setCustomAmount("");
    } catch {
      addToast("error", "Error de conexión. Intenta nuevamente.");
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCLP = (amount: number) => {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Apoya al Atleta</h1>
          </div>
          <p className="text-blue-200">
            Tu contribución hace posible este sueño deportivo
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mission Section */}
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-8">
          <div className="max-w-3xl mx-auto text-center">
            <Target className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              ¿Por qué necesito tu apoyo?
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              El triatlón es un deporte que requiere dedicación completa.
              Inscripciones a carreras, equipamiento, nutrición, viajes a
              competencias, y entrenadores son costos significativos que se
              acumulan. Tu apoyo me permite concentrarme en lo que más amo:
              entrenar y competir, mientras inspiro a otros a superar sus
              límites.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
              <div className="bg-blue-50 rounded-xl p-4">
                <p className="font-bold text-primary text-lg">$200.000</p>
                <p className="text-gray-500">Meta: Inscripción Ironman 70.3</p>
              </div>
              <div className="bg-green-50 rounded-xl p-4">
                <p className="font-bold text-green-600 text-lg">$85.000</p>
                <p className="text-gray-500">Recaudado hasta ahora</p>
              </div>
              <div className="bg-orange-50 rounded-xl p-4">
                <p className="font-bold text-orange-600 text-lg">42%</p>
                <p className="text-gray-500">De la meta alcanzada</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-6">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-accent to-primary h-3 rounded-full transition-all duration-1000"
                  style={{ width: "42%" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Support Tiers */}
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Niveles de Apoyo
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {supportTiers.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white rounded-2xl shadow-sm border overflow-hidden transition-shadow hover:shadow-lg ${
                tier.popular ? "border-accent ring-2 ring-accent/20" : "border-gray-100"
              }`}
            >
              {tier.popular && (
                <div className="bg-accent text-white text-center py-1 text-xs font-semibold uppercase tracking-wider">
                  Más Popular
                </div>
              )}
              <div className="p-6">
                <div
                  className={`w-12 h-12 bg-gradient-to-br ${tier.color} rounded-xl flex items-center justify-center mb-4`}
                >
                  <tier.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">{tier.name}</h3>
                <div className="flex items-baseline gap-1 mt-2 mb-4">
                  <span className="text-3xl font-bold text-primary">
                    ${tier.price}
                  </span>
                  <span className="text-sm text-gray-400">CLP {tier.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setSelectedAmount(parseInt(tier.price.replace(".", "")));
                    document.getElementById("donation-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                    tier.popular
                      ? "bg-accent text-white hover:bg-primary"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  Seleccionar
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Donation Form */}
        <div
          id="donation-form"
          className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-gray-800">
              Realizar Donación
            </h2>
          </div>

          <form onSubmit={handleDonate} className="space-y-6">
            {/* Amount Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Monto de donación (CLP)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3">
                {donationAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => {
                      setSelectedAmount(amount);
                      setCustomAmount("");
                    }}
                    className={`py-3 rounded-xl font-semibold text-sm transition-all ${
                      selectedAmount === amount && !customAmount
                        ? "bg-primary text-white shadow-md"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {formatCLP(amount)}
                  </button>
                ))}
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">
                  $
                </span>
                <input
                  type="number"
                  placeholder="Otro monto"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    if (e.target.value) setSelectedAmount(0);
                  }}
                  className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

            {/* Donor info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tu nombre (opcional)
                </label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email (para recibo)
                </label>
                <input
                  type="email"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  placeholder="tu@email.com"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mensaje de apoyo (opcional)
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="¡Mucho éxito en tu próxima carrera!"
                rows={3}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none"
              />
            </div>

            {/* Payment methods info */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <Shield className="w-5 h-5 text-green-500 flex-shrink-0" />
              <div className="text-sm text-gray-500">
                <p className="font-medium text-gray-700">Pago seguro</p>
                <p>
                  Procesado de forma segura. Aceptamos tarjetas de crédito,
                  débito y transferencia bancaria.
                </p>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isProcessing}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                isProcessing
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-accent to-primary text-white hover:shadow-lg hover:shadow-primary/25"
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Procesando...
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5" />
                  Donar{" "}
                  {formatCLP(
                    customAmount ? parseInt(customAmount) : selectedAmount
                  )}
                </>
              )}
            </button>
          </form>
        </div>

        {/* Recent Supporters */}
        <div className="max-w-2xl mx-auto mt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4 text-center">
            Últimos Apoyos
          </h3>
          <div className="space-y-3">
            {[
              { name: "María G.", amount: 20000, message: "¡Vamos con todo al Ironman!", date: "Hace 2 días" },
              { name: "Juan P.", amount: 10000, message: "Inspirador tu dedicación", date: "Hace 5 días" },
              { name: "Anónimo", amount: 5000, message: "", date: "Hace 1 semana" },
              { name: "Roberto S.", amount: 50000, message: "Cuenta conmigo para el 70.3!", date: "Hace 2 semanas" },
            ].map((supporter, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center gap-4"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {supporter.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-800 text-sm">
                      {supporter.name}
                    </span>
                    <span className="text-xs text-gray-400">
                      {supporter.date}
                    </span>
                  </div>
                  {supporter.message && (
                    <p className="text-sm text-gray-500 truncate">
                      {supporter.message}
                    </p>
                  )}
                </div>
                <span className="font-bold text-primary text-sm">
                  {formatCLP(supporter.amount)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
