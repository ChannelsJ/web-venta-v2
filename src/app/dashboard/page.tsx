"use client";

import { useState } from "react";
import {
  Activity,
  Bike,
  Calendar,
  ChevronDown,
  Clock,
  Flame,
  Heart,
  Mountain,
  TrendingDown,
  TrendingUp,
  Minus,
  Waves,
  Zap,
} from "lucide-react";
import { mockActivities, weeklyVolumes } from "@/lib/mock-data";
import { calculateStats, formatTime, formatPace } from "@/lib/strava";

type DisciplineFilter = "all" | "Swim" | "Ride" | "Run";

export default function DashboardPage() {
  const [filter, setFilter] = useState<DisciplineFilter>("all");
  const stats = calculateStats(mockActivities);

  const filteredActivities =
    filter === "all"
      ? mockActivities
      : mockActivities.filter((a) => a.type === filter);

  const trendIcon = (trend: "up" | "down" | "stable") => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const maxVolume = Math.max(...weeklyVolumes.map((w) => w.bike));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Dashboard de Entrenamiento</h1>
          </div>
          <p className="text-blue-200">
            Datos sincronizados desde Strava — Análisis y progreso del deportista
          </p>

          <div className="mt-6 inline-flex items-center gap-2 bg-strava text-white px-4 py-2 rounded-lg text-sm font-medium">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
            </svg>
            Conectado con Strava
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">Total Actividades</span>
              <Activity className="w-5 h-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-gray-800">{stats.totalActivities}</p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">Distancia Total</span>
              <Zap className="w-5 h-5 text-accent" />
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {stats.totalDistance.toFixed(0)}
              <span className="text-sm font-normal text-gray-400 ml-1">km</span>
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">Tiempo Total</span>
              <Clock className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {stats.totalTime.toFixed(1)}
              <span className="text-sm font-normal text-gray-400 ml-1">hrs</span>
            </p>
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-500">Elevación Total</span>
              <Mountain className="w-5 h-5 text-orange-500" />
            </div>
            <p className="text-3xl font-bold text-gray-800">
              {stats.totalElevation.toFixed(0)}
              <span className="text-sm font-normal text-gray-400 ml-1">m</span>
            </p>
          </div>
        </div>

        {/* Discipline Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Swim */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Waves className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Natación</h3>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  Tendencia {trendIcon(stats.swimStats.recentTrend)}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Distancia total</span>
                <span className="font-semibold">{stats.swimStats.totalDistance.toFixed(1)} km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Sesiones</span>
                <span className="font-semibold">{stats.swimStats.totalActivities}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Mayor distancia</span>
                <span className="font-semibold">{stats.swimStats.longestActivity.toFixed(1)} km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tiempo total</span>
                <span className="font-semibold">{stats.swimStats.totalTime.toFixed(1)} hrs</span>
              </div>
              <div className="w-full bg-blue-100 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-500 h-2 rounded-full"
                  style={{ width: `${Math.min((stats.swimStats.totalDistance / 20) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400">Meta mensual: 20 km</p>
            </div>
          </div>

          {/* Bike */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Bike className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Ciclismo</h3>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  Tendencia {trendIcon(stats.bikeStats.recentTrend)}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Distancia total</span>
                <span className="font-semibold">{stats.bikeStats.totalDistance.toFixed(0)} km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Sesiones</span>
                <span className="font-semibold">{stats.bikeStats.totalActivities}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Mayor distancia</span>
                <span className="font-semibold">{stats.bikeStats.longestActivity.toFixed(0)} km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tiempo total</span>
                <span className="font-semibold">{stats.bikeStats.totalTime.toFixed(1)} hrs</span>
              </div>
              <div className="w-full bg-green-100 rounded-full h-2 mt-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: `${Math.min((stats.bikeStats.totalDistance / 500) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400">Meta mensual: 500 km</p>
            </div>
          </div>

          {/* Run */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Running</h3>
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  Tendencia {trendIcon(stats.runStats.recentTrend)}
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Distancia total</span>
                <span className="font-semibold">{stats.runStats.totalDistance.toFixed(1)} km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Sesiones</span>
                <span className="font-semibold">{stats.runStats.totalActivities}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Mayor distancia</span>
                <span className="font-semibold">{stats.runStats.longestActivity.toFixed(1)} km</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tiempo total</span>
                <span className="font-semibold">{stats.runStats.totalTime.toFixed(1)} hrs</span>
              </div>
              <div className="w-full bg-orange-100 rounded-full h-2 mt-2">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{ width: `${Math.min((stats.runStats.totalDistance / 150) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400">Meta mensual: 150 km</p>
            </div>
          </div>
        </div>

        {/* Weekly Volume Chart */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Volumen Semanal de Entrenamiento</h3>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Chart labels */}
              <div className="flex items-center gap-6 mb-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full" />
                  <span className="text-gray-500">Natación (km)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="text-gray-500">Ciclismo (km)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full" />
                  <span className="text-gray-500">Running (km)</span>
                </div>
              </div>

              {/* Simple bar chart */}
              <div className="flex items-end gap-2 h-48">
                {weeklyVolumes.map((week, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex gap-0.5 items-end h-40">
                      <div
                        className="flex-1 bg-blue-400 rounded-t-sm min-h-[2px]"
                        style={{ height: `${(week.swim / 15) * 100}%` }}
                        title={`Natación: ${week.swim} km`}
                      />
                      <div
                        className="flex-1 bg-green-400 rounded-t-sm min-h-[2px]"
                        style={{ height: `${(week.bike / maxVolume) * 100}%` }}
                        title={`Ciclismo: ${week.bike} km`}
                      />
                      <div
                        className="flex-1 bg-orange-400 rounded-t-sm min-h-[2px]"
                        style={{ height: `${(week.run / 55) * 100}%` }}
                        title={`Running: ${week.run} km`}
                      />
                    </div>
                    <span className="text-[10px] text-gray-400 mt-1">{week.week}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activities List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-gray-800">Actividades</h3>
              <div className="flex gap-2">
                {(["all", "Swim", "Ride", "Run"] as DisciplineFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      filter === f
                        ? "bg-primary text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {f === "all" ? "Todas" : f === "Swim" ? "Natación" : f === "Ride" ? "Ciclismo" : "Running"}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="divide-y divide-gray-50">
            {filteredActivities.map((activity) => (
              <div
                key={activity.id}
                className="p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  {activity.type === "Swim" && (
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Waves className="w-5 h-5 text-blue-600" />
                    </div>
                  )}
                  {activity.type === "Ride" && (
                    <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Bike className="w-5 h-5 text-green-600" />
                    </div>
                  )}
                  {activity.type === "Run" && (
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Flame className="w-5 h-5 text-orange-600" />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-800 truncate">
                      {activity.name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {new Date(activity.start_date).toLocaleDateString("es-CL", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </p>
                  </div>

                  <div className="hidden sm:flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <p className="font-semibold text-gray-800">
                        {(activity.distance / 1000).toFixed(1)} km
                      </p>
                      <p className="text-gray-400 text-xs">Distancia</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-gray-800">
                        {formatTime(activity.moving_time)}
                      </p>
                      <p className="text-gray-400 text-xs">Tiempo</p>
                    </div>
                    <div className="text-center">
                      <p className="font-semibold text-gray-800">
                        {formatPace(activity.average_speed, activity.type)}
                      </p>
                      <p className="text-gray-400 text-xs">Ritmo</p>
                    </div>
                    {activity.average_heartrate && (
                      <div className="text-center">
                        <p className="font-semibold text-gray-800 flex items-center gap-1">
                          <Heart className="w-3 h-3 text-red-400" />
                          {activity.average_heartrate}
                        </p>
                        <p className="text-gray-400 text-xs">FC Prom</p>
                      </div>
                    )}
                    {activity.total_elevation_gain > 0 && (
                      <div className="text-center">
                        <p className="font-semibold text-gray-800">
                          {activity.total_elevation_gain}m
                        </p>
                        <p className="text-gray-400 text-xs">Elevación</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
