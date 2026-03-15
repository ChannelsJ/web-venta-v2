import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-primary/20 mb-4">404</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Página no encontrada
        </h1>
        <p className="text-gray-500 mb-8">
          La página que buscas no existe o ha sido movida. Pero no te preocupes,
          ¡el triatlón sigue!
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
          >
            <Home className="w-5 h-5" />
            Ir al Inicio
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors border border-gray-200"
          >
            <ArrowLeft className="w-5 h-5" />
            Ver Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
