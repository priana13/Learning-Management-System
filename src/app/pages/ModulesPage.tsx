import { Link } from "react-router";
import { ChevronRight, Clock, BookOpen, Award } from "lucide-react";
import { myModules } from "../data/mockData";

export function ModulesPage() {
  const activeModules = myModules.filter((m) => m.status === 'active');
  const completedModules = myModules.filter((m) => m.status === 'completed');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
        <h1 className="font-bold text-xl md:text-2xl">Module Saya</h1>
        <p className="text-sm text-gray-600 mt-1">
          Module yang sedang dan sudah kamu ikuti
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Active Modules */}
        {activeModules.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Module Aktif</h2>
              <span className="text-sm text-gray-500">{activeModules.length} module</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeModules.map((module) => (
                <Link
                  key={module.id}
                  to={`/modules/${module.id}`}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      {module.category}
                    </span>
                    <ChevronRight className="size-5 text-gray-400" />
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2">{module.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {module.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="size-4" />
                      <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="size-4" />
                      <span>{module.totalLessons} pertemuan</span>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium text-blue-600">{module.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${module.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Completed Modules */}
        {completedModules.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-lg">Module Selesai</h2>
              <span className="text-sm text-gray-500">{completedModules.length} module</span>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {completedModules.map((module) => (
                <Link
                  key={module.id}
                  to={`/modules/${module.id}`}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      Selesai
                    </span>
                    <Award className="size-5 text-green-600" />
                  </div>

                  <h3 className="font-semibold text-gray-900 mb-2">{module.title}</h3>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {module.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="size-4" />
                      <span>{module.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <BookOpen className="size-4" />
                      <span>{module.totalLessons} pertemuan</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-green-600">
                    <Award className="size-4" />
                    <span>Sertifikat tersedia</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Explore More */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">
                Cari Module Lainnya?
              </h3>
              <p className="text-sm text-gray-600">
                Jelajahi module pembelajaran yang tersedia
              </p>
            </div>
            <Link
              to="/available-modules"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Jelajahi
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
