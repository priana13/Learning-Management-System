import { Link } from "react-router";
import { ChevronLeft, Clock, BookOpen, Lock } from "lucide-react";
import { availableModules } from "../data/mockData";

export function AvailableModulesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
        <Link
          to="/modules"
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3"
        >
          <ChevronLeft className="size-5" />
          <span className="text-sm">Kembali</span>
        </Link>
        <h1 className="font-bold text-xl md:text-2xl">Module Tersedia</h1>
        <p className="text-sm text-gray-600 mt-1">
          Jelajahi module pembelajaran yang dapat kamu ikuti
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-900">
            💡 <span className="font-medium">Info:</span> Hubungi admin atau HR untuk mendaftar module
            yang kamu minati
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableModules.map((module) => (
            <div
              key={module.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* Module Header */}
              <div className="h-32 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <BookOpen className="size-12 text-blue-600 opacity-50" />
              </div>

              {/* Module Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                    {module.category}
                  </span>
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full flex items-center gap-1">
                    <Lock className="size-3" />
                    Tersedia
                  </span>
                </div>

                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                  {module.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {module.description}
                </p>

                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-1">
                    <Clock className="size-4" />
                    <span>{module.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <BookOpen className="size-4" />
                    <span>{module.totalLessons} pertemuan</span>
                  </div>
                </div>

                <button className="w-full py-2.5 border-2 border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium text-sm">
                  Daftar Module
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-900 mb-3">
            Ingin Mengikuti Module?
          </h3>
          <p className="text-gray-600 text-sm mb-4">
            Hubungi tim HR atau admin pembelajaran untuk mendaftar module yang sesuai
            dengan kebutuhan pengembangan karirmu.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Hubungi HR
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
              Kirim Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
