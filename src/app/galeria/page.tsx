"use client";

import { useState } from "react";
import {
  Camera,
  ExternalLink,
  Facebook,
  Film,
  Image,
  Instagram,
  Play,
  X,
  Youtube,
} from "lucide-react";
import { mockMedia } from "@/lib/mock-data";
import { MediaItem } from "@/lib/types";

type MediaFilter = "all" | "image" | "video" | "youtube" | "social";
type CategoryFilter = "all" | "race" | "training" | "lifestyle" | "event";

export default function GaleriaPage() {
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const filteredMedia = mockMedia.filter((item) => {
    const matchesMedia =
      mediaFilter === "all" ||
      (mediaFilter === "social"
        ? item.type === "instagram" || item.type === "facebook"
        : mediaFilter === "video"
          ? item.type === "video" || item.type === "youtube"
          : item.type === mediaFilter);
    const matchesCategory =
      categoryFilter === "all" || item.category === categoryFilter;
    return matchesMedia && matchesCategory;
  });

  const getTypeIcon = (type: MediaItem["type"]) => {
    switch (type) {
      case "image":
        return <Camera className="w-4 h-4" />;
      case "video":
        return <Film className="w-4 h-4" />;
      case "youtube":
        return <Youtube className="w-4 h-4" />;
      case "instagram":
        return <Instagram className="w-4 h-4" />;
      case "facebook":
        return <Facebook className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: MediaItem["type"]) => {
    switch (type) {
      case "image":
        return "bg-blue-100 text-blue-600";
      case "video":
        return "bg-purple-100 text-purple-600";
      case "youtube":
        return "bg-red-100 text-red-600";
      case "instagram":
        return "bg-pink-100 text-pink-600";
      case "facebook":
        return "bg-indigo-100 text-indigo-600";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-dark to-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-2">
            <Image className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Galería Multimedia</h1>
          </div>
          <p className="text-blue-200">
            Fotos, videos y momentos de carreras y entrenamientos
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">
              Tipo de contenido
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "all" as MediaFilter, label: "Todo" },
                { value: "image" as MediaFilter, label: "Fotos" },
                { value: "video" as MediaFilter, label: "Videos" },
                { value: "social" as MediaFilter, label: "Redes Sociales" },
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setMediaFilter(value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    mediaFilter === value
                      ? "bg-primary text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">
              Categoría
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                { value: "all" as CategoryFilter, label: "Todas" },
                { value: "race" as CategoryFilter, label: "Carreras" },
                { value: "training" as CategoryFilter, label: "Entrenamientos" },
                { value: "lifestyle" as CategoryFilter, label: "Lifestyle" },
              ].map(({ value, label }) => (
                <button
                  key={value}
                  onClick={() => setCategoryFilter(value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    categoryFilter === value
                      ? "bg-accent text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredMedia.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <img
                  src={item.thumbnail || item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  {(item.type === "video" || item.type === "youtube") && (
                    <div className="w-14 h-14 bg-white/90 rounded-full flex items-center justify-center shadow-lg opacity-90 group-hover:opacity-100 transition-opacity">
                      <Play className="w-6 h-6 text-primary ml-0.5" />
                    </div>
                  )}
                </div>

                {/* Type badge */}
                <div className="absolute top-3 left-3">
                  <div
                    className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${getTypeColor(item.type)}`}
                  >
                    {getTypeIcon(item.type)}
                    <span>
                      {item.type === "image"
                        ? "Foto"
                        : item.type === "video"
                          ? "Video"
                          : item.type === "youtube"
                            ? "YouTube"
                            : item.type === "instagram"
                              ? "Instagram"
                              : "Facebook"}
                    </span>
                  </div>
                </div>

                {/* Category badge */}
                <div className="absolute top-3 right-3">
                  <span className="bg-black/50 text-white px-2 py-1 rounded-lg text-xs backdrop-blur-sm">
                    {item.category === "race"
                      ? "Carrera"
                      : item.category === "training"
                        ? "Entreno"
                        : item.category === "lifestyle"
                          ? "Lifestyle"
                          : "Evento"}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-800 text-sm truncate">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-xs text-gray-500 mt-1 truncate">
                    {item.description}
                  </p>
                )}
                <p className="text-xs text-gray-400 mt-2">
                  {new Date(item.date).toLocaleDateString("es-CL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredMedia.length === 0 && (
          <div className="text-center py-16">
            <Camera className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-400 text-lg">
              No hay contenido para los filtros seleccionados
            </p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div
                  className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${getTypeColor(selectedItem.type)}`}
                >
                  {getTypeIcon(selectedItem.type)}
                </div>
                <h3 className="font-bold text-gray-800">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <div className="p-4">
              {selectedItem.type === "image" ? (
                <img
                  src={selectedItem.url}
                  alt={selectedItem.title}
                  className="w-full max-h-[60vh] object-contain rounded-lg"
                />
              ) : selectedItem.type === "youtube" ? (
                <div className="aspect-video">
                  <iframe
                    src={selectedItem.url.replace("watch?v=", "embed/")}
                    className="w-full h-full rounded-lg"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
                  <a
                    href={selectedItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                  >
                    Abrir en {selectedItem.type === "instagram" ? "Instagram" : "Facebook"}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              )}

              {selectedItem.description && (
                <p className="mt-4 text-gray-600">
                  {selectedItem.description}
                </p>
              )}
              <p className="mt-2 text-sm text-gray-400">
                {new Date(selectedItem.date).toLocaleDateString("es-CL", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
