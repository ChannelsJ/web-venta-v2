"use client";

import { useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Medal,
  Target,
  Trophy,
} from "lucide-react";
import { mockRaces } from "@/lib/mock-data";

type RaceFilter = "all" | "upcoming" | "completed";

export default function CalendarioPage() {
  const [filter, setFilter] = useState<RaceFilter>("all");

  const filteredRaces =
    filter === "all"
      ? mockRaces
      : mockRaces.filter((r) => r.status === filter);

  const upcomingRaces = mockRaces.filter((r) => r.status === "upcoming");
  const completedRaces = mockRaces.filter((r) => r.status === "completed");

  const nextRace = upcomingRaces[0];
  const daysUntilNext = nextRace
    ? Math.ceil(
        (new Date(nextRace.date).getTime() - new Date().getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Calendar className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Calendario de Carreras</h1>
          </div>
          <p className="text-blue-200">
            Próximos desafíos y resultados pasados
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Countdown to next race */}
        {nextRace && daysUntilNext !== null && (
          <div className="bg-gradient-to-r from-accent to-primary rounded-2xl p-8 text-white mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-16 translate-x-16" />
            <div className="relative">
              <p className="text-sm text-blue-200 uppercase tracking-wider font-semibold mb-2">
                Próximo Desafío
              </p>
              <h2 className="text-3xl font-bold mb-4">{nextRace.name}</h2>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-200" />
                  <span>
                    {new Date(nextRace.date).toLocaleDateString("es-CL", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-blue-200" />
                  <span>{nextRace.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-200" />
                  <span>{nextRace.distance}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4 text-center">
                  <p className="text-4xl font-bold">{daysUntilNext}</p>
                  <p className="text-sm text-blue-200">días</p>
                </div>
                <div className="text-lg font-medium">
                  para la siguiente carrera
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-bold text-primary">{mockRaces.length}</p>
            <p className="text-sm text-gray-500">Total Carreras</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-bold text-accent">{upcomingRaces.length}</p>
            <p className="text-sm text-gray-500">Próximas</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-bold text-success">{completedRaces.length}</p>
            <p className="text-sm text-gray-500">Completadas</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 text-center">
            <p className="text-3xl font-bold text-warning">
              {completedRaces.filter((r) => r.result && r.result.position && r.result.position <= 10).length}
            </p>
            <p className="text-sm text-gray-500">Top 10</p>
          </div>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6">
          {(["all", "upcoming", "completed"] as RaceFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-primary text-white"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              {f === "all" ? "Todas" : f === "upcoming" ? "Próximas" : "Completadas"}
            </button>
          ))}
        </div>

        {/* Race list */}
        <div className="space-y-4">
          {filteredRaces.map((race) => (
            <div
              key={race.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="flex">
                {/* Date column */}
                <div
                  className={`w-24 flex-shrink-0 flex flex-col items-center justify-center p-4 ${
                    race.status === "upcoming"
                      ? "bg-gradient-to-b from-primary to-accent text-white"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  <span className="text-2xl font-bold">
                    {new Date(race.date).getDate()}
                  </span>
                  <span className="text-sm uppercase">
                    {new Date(race.date).toLocaleDateString("es-CL", {
                      month: "short",
                    })}
                  </span>
                  <span className="text-xs opacity-75">
                    {new Date(race.date).getFullYear()}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider ${
                            race.type === "sprint"
                              ? "bg-blue-100 text-blue-700"
                              : race.type === "olympic"
                                ? "bg-green-100 text-green-700"
                                : race.type === "half-ironman"
                                  ? "bg-orange-100 text-orange-700"
                                  : "bg-red-100 text-red-700"
                          }`}
                        >
                          {race.type === "sprint"
                            ? "Sprint"
                            : race.type === "olympic"
                              ? "Olímpico"
                              : race.type === "half-ironman"
                                ? "70.3"
                                : "Ironman"}
                        </span>
                        {race.status === "completed" && (
                          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">
                            Completada
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1">
                        {race.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {race.location}
                        </div>
                        {race.distance && (
                          <div className="flex items-center gap-1">
                            <Target className="w-4 h-4" />
                            {race.distance}
                          </div>
                        )}
                      </div>
                      {race.description && (
                        <p className="text-sm text-gray-500 mt-2">
                          {race.description}
                        </p>
                      )}
                    </div>

                    {/* Result or Registration */}
                    <div className="flex-shrink-0 ml-4">
                      {race.result ? (
                        <div className="text-center bg-gray-50 rounded-xl p-4">
                          <div className="flex items-center gap-1 justify-center mb-1">
                            <Medal className="w-5 h-5 text-yellow-500" />
                            <span className="text-2xl font-bold text-gray-800">
                              #{race.result.position}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            {race.result.category}
                          </p>
                          <p className="text-sm font-semibold text-gray-700 mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {race.result.time}
                          </p>
                        </div>
                      ) : race.registrationUrl ? (
                        <a
                          href={race.registrationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors"
                        >
                          Inscripción
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
