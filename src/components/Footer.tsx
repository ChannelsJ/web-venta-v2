import Link from "next/link";
import { Instagram, Facebook, Youtube, Trophy } from "lucide-react";
import { athleteProfile } from "@/lib/mock-data";

export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent-light rounded-xl flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">TriAthlete Pro</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
              Sigue el viaje de {athleteProfile.name} hacia sus metas en el
              triatlón. Cada kilómetro cuenta, cada entrenamiento suma.
              ¡Acompáñame en esta aventura!
            </p>
            <div className="flex gap-3 mt-4">
              {athleteProfile.socialMedia.instagram && (
                <a
                  href={athleteProfile.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              )}
              {athleteProfile.socialMedia.facebook && (
                <a
                  href={athleteProfile.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              )}
              {athleteProfile.socialMedia.youtube && (
                <a
                  href={athleteProfile.socialMedia.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              )}
              {athleteProfile.socialMedia.strava && (
                <a
                  href={athleteProfile.socialMedia.strava}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-strava rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity"
                >
                  <Activity className="w-5 h-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent-light">
              Navegación
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Estadísticas</Link></li>
              <li><Link href="/calendario" className="hover:text-white transition-colors">Calendario</Link></li>
              <li><Link href="/galeria" className="hover:text-white transition-colors">Galería</Link></li>
              <li><Link href="/apoyo" className="hover:text-white transition-colors">Apoyar</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-accent-light">
              Contacto
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>{athleteProfile.email}</li>
              <li>{athleteProfile.location}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} {athleteProfile.name} — TriAthlete Pro.
            Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Activity(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  );
}
