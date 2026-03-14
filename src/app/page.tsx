import Link from "next/link";
import Image from "next/image";
import {
  Activity,
  Calendar,
  ChevronRight,
  Flame,
  Heart,
  Mountain,
  Target,
  Trophy,
  Waves,
  Bike,
} from "lucide-react";
import { athleteProfile, mockActivities, mockRaces } from "@/lib/mock-data";
import { calculateStats, formatTime } from "@/lib/strava";
import AnimateOnScroll from "@/components/AnimateOnScroll";

export default function HomePage() {
  const stats = calculateStats(mockActivities);
  const upcomingRaces = mockRaces
    .filter((r) => r.status === "upcoming")
    .slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-accent opacity-95" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-light rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <Flame className="w-4 h-4 text-orange-400" />
                <span>Triatleta en camino al Ironman</span>
              </div>

              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                {athleteProfile.name.split(" ")[0]}
                <br />
                <span className="text-accent-light">
                  {athleteProfile.name.split(" ").slice(1).join(" ")}
                </span>
              </h1>

              <p className="text-lg text-blue-100 max-w-lg leading-relaxed">
                {athleteProfile.bio}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-6 py-3 rounded-xl hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Activity className="w-5 h-5" />
                  Ver Estadísticas
                  <ChevronRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/apoyo"
                  className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/20"
                >
                  <Heart className="w-5 h-5" />
                  Apoyar al Atleta
                </Link>
              </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Waves, value: stats.swimStats.totalDistance.toFixed(1), label: "Natación", color: "text-blue-300", suffix: "km" },
                { icon: Bike, value: stats.bikeStats.totalDistance.toFixed(0), label: "Ciclismo", color: "text-green-300", suffix: "km" },
                { icon: Flame, value: stats.runStats.totalDistance.toFixed(1), label: "Running", color: "text-orange-300", suffix: "km" },
                { icon: Mountain, value: stats.totalElevation.toFixed(0), label: "Elevación", color: "text-yellow-300", suffix: "m" },
              ].map((item, i) => (
                <div
                  key={item.label}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300 hover:scale-[1.02]"
                >
                  <item.icon className={`w-8 h-8 ${item.color} mb-3`} />
                  <p className="text-3xl font-bold text-white">
                    {item.value}
                    <span className="text-sm font-normal text-blue-200 ml-1">{item.suffix}</span>
                  </p>
                  <p className="text-blue-200 text-sm mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 82.5C1248 75 1344 60 1392 52.5L1440 45V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* Motivational Quote */}
      <section className="py-16 bg-white">
        <AnimateOnScroll animation="fade-up">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <blockquote className="text-2xl md:text-3xl font-light text-gray-700 italic leading-relaxed">
              &ldquo;El triatlón no se trata solo de cruzar la meta, se trata del viaje
              que recorres para llegar a ella. Cada entrenamiento es una oportunidad
              de ser mejor que ayer.&rdquo;
            </blockquote>
            <p className="mt-4 text-primary font-semibold">— {athleteProfile.name}</p>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Recent Activity */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-primary-dark">
                  Actividad Reciente
                </h2>
                <p className="text-gray-500 mt-1">
                  Últimos entrenamientos registrados en Strava
                </p>
              </div>
              <Link
                href="/dashboard"
                className="flex items-center gap-1 text-primary font-medium hover:text-accent transition-colors"
              >
                Ver todo <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockActivities.slice(0, 4).map((activity, i) => (
              <AnimateOnScroll key={activity.id} animation="fade-up" delay={i * 100}>
                <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                  <div className="flex items-center gap-2 mb-3">
                    {activity.type === "Swim" && (
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Waves className="w-4 h-4 text-blue-600" />
                      </div>
                    )}
                    {activity.type === "Ride" && (
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <Bike className="w-4 h-4 text-green-600" />
                      </div>
                    )}
                    {activity.type === "Run" && (
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center">
                        <Flame className="w-4 h-4 text-orange-600" />
                      </div>
                    )}
                    <span className="text-xs text-gray-400">
                      {new Date(activity.start_date).toLocaleDateString("es-CL", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-2 truncate">
                    {activity.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                    <div>
                      <p className="font-semibold text-gray-800">
                        {(activity.distance / 1000).toFixed(1)} km
                      </p>
                      <p>Distancia</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {formatTime(activity.moving_time)}
                      </p>
                      <p>Tiempo</p>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Races */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold text-primary-dark">
                  Próximos Desafíos
                </h2>
                <p className="text-gray-500 mt-1">
                  Las carreras que vienen en el calendario
                </p>
              </div>
              <Link
                href="/calendario"
                className="flex items-center gap-1 text-primary font-medium hover:text-accent transition-colors"
              >
                Ver calendario <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingRaces.map((race, i) => (
              <AnimateOnScroll key={race.id} animation="fade-up" delay={i * 150}>
                <div className="bg-gradient-to-br from-primary-dark to-primary rounded-2xl p-6 text-white relative overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-8 translate-x-8 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs bg-white/20 px-3 py-1 rounded-full uppercase font-semibold tracking-wider">
                        {race.type === "sprint"
                          ? "Sprint"
                          : race.type === "olympic"
                            ? "Olímpico"
                            : race.type === "half-ironman"
                              ? "70.3"
                              : "Ironman"}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{race.name}</h3>
                    <div className="flex items-center gap-2 text-blue-200 text-sm mb-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(race.date).toLocaleDateString("es-CL", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-blue-200 text-sm mb-3">
                      <Target className="w-4 h-4" />
                      {race.distance}
                    </div>
                    <p className="text-blue-100 text-sm leading-relaxed">
                      {race.description}
                    </p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-20 bg-gradient-to-r from-accent to-primary">
        <AnimateOnScroll animation="zoom-in">
          <div className="max-w-4xl mx-auto px-4 text-center text-white">
            <Trophy className="w-16 h-16 mx-auto mb-6 opacity-80" />
            <h2 className="text-4xl font-bold mb-4">
              ¿Quieres ser parte de este viaje?
            </h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Tu apoyo hace posible que siga persiguiendo mis sueños en el
              triatlón. Cada contribución me acerca más a la línea de meta.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/apoyo"
                className="inline-flex items-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-xl hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 text-lg"
              >
                <Heart className="w-5 h-5" />
                Apoyar Ahora
              </Link>
              <Link
                href="/galeria"
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/20 text-lg"
              >
                Ver Galería
              </Link>
            </div>
          </div>
        </AnimateOnScroll>
      </section>

      {/* Disciplines */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimateOnScroll animation="fade-up">
            <h2 className="text-3xl font-bold text-primary-dark text-center mb-12">
              Tres Disciplinas, Una Pasión
            </h2>
          </AnimateOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Waves,
                title: "Natación",
                desc: "Donde todo comienza. El agua es mi primer campo de batalla, donde la técnica y la resistencia se encuentran.",
                color: "bg-blue-100 group-hover:bg-blue-200",
                iconColor: "text-blue-600",
              },
              {
                icon: Bike,
                title: "Ciclismo",
                desc: "Kilómetros de libertad sobre dos ruedas. La etapa más larga donde la estrategia marca la diferencia.",
                color: "bg-green-100 group-hover:bg-green-200",
                iconColor: "text-green-600",
              },
              {
                icon: Flame,
                title: "Running",
                desc: "El último desafío antes de la meta. Aquí es donde se demuestra la verdadera fortaleza mental.",
                color: "bg-orange-100 group-hover:bg-orange-200",
                iconColor: "text-orange-600",
              },
            ].map((d, i) => (
              <AnimateOnScroll key={d.title} animation="fade-up" delay={i * 150}>
                <div className="text-center group">
                  <div
                    className={`w-20 h-20 ${d.color} rounded-2xl flex items-center justify-center mx-auto mb-4 transition-colors duration-300`}
                  >
                    <d.icon className={`w-10 h-10 ${d.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{d.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{d.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
