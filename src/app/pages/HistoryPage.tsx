import { Link } from "react-router";
import { Calendar, CheckCircle, BookOpen, FileText } from "lucide-react";
import { myModules, lessons, quizResults } from "../data/mockData";

export function HistoryPage() {
  const completedLessons = lessons.filter((l) => l.isCompleted);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
        <h1 className="font-bold text-xl md:text-2xl">History Pembelajaran</h1>
        <p className="text-sm text-gray-600 mt-1">
          Riwayat materi dan evaluasi yang telah kamu selesaikan
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {completedLessons.length}
            </div>
            <p className="text-sm text-gray-600">Materi Selesai</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {quizResults.length}
            </div>
            <p className="text-sm text-gray-600">Evaluasi Selesai</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {Math.round(
                quizResults.reduce((acc, r) => acc + (r.score / r.maxScore) * 100, 0) /
                  quizResults.length
              )}
              %
            </div>
            <p className="text-sm text-gray-600">Rata-rata Nilai</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-2xl font-bold text-orange-600 mb-1">
              {myModules.filter((m) => m.status === 'completed').length}
            </div>
            <p className="text-sm text-gray-600">Module Selesai</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-5 border-b border-gray-200">
            <h2 className="font-semibold">Aktivitas Terbaru</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {completedLessons.slice(0, 10).map((lesson) => {
              const quizResult = quizResults.find((r) => r.lessonId === lesson.id);
              const module = myModules.find((m) => m.id === lesson.moduleId);

              return (
                <div key={lesson.id} className="p-5 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="size-6 text-green-600" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <p className="font-medium text-gray-900">{lesson.title}</p>
                          <p className="text-sm text-gray-600">{module?.title}</p>
                        </div>
                        <span className="text-xs text-gray-500 flex-shrink-0">
                          Hari ke-{lesson.day}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1 text-gray-600">
                          <BookOpen className="size-4" />
                          <span className="capitalize">{lesson.type}</span>
                        </div>

                        {quizResult && (
                          <div className="flex items-center gap-1 text-green-600">
                            <FileText className="size-4" />
                            <span>
                              Nilai: {quizResult.score}/{quizResult.maxScore}
                            </span>
                          </div>
                        )}

                        {quizResult && (
                          <div className="flex items-center gap-1 text-gray-500">
                            <Calendar className="size-4" />
                            <span>
                              {new Date(quizResult.completedAt).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'short',
                              })}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Module History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-5 border-b border-gray-200">
            <h2 className="font-semibold">Riwayat Module</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {myModules.map((module) => (
              <Link
                key={module.id}
                to={`/modules/${module.id}`}
                className="block p-5 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      module.status === 'completed'
                        ? 'bg-green-100'
                        : 'bg-blue-100'
                    }`}
                  >
                    {module.status === 'completed' ? (
                      <CheckCircle className="size-6 text-green-600" />
                    ) : (
                      <BookOpen className="size-6 text-blue-600" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <p className="font-medium text-gray-900">{module.title}</p>
                        <p className="text-sm text-gray-600">{module.category}</p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full flex-shrink-0 ${
                          module.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {module.status === 'completed' ? 'Selesai' : 'Aktif'}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span>
                        {module.completedLessons}/{module.totalLessons} pertemuan
                      </span>
                      <span>{module.duration}</span>
                    </div>

                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full ${
                          module.status === 'completed' ? 'bg-green-600' : 'bg-blue-600'
                        }`}
                        style={{ width: `${module.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
