import { useParams, Link } from "react-router";
import { ChevronLeft, Clock, BookOpen, Lock, CheckCircle, Award, Play } from "lucide-react";
import { myModules, lessons } from "../data/mockData";

export function ModuleDetailPage() {
  const { moduleId } = useParams();
  const module = myModules.find((m) => m.id === moduleId);
  const moduleLessons = lessons.filter((l) => l.moduleId === moduleId);

  if (!module) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-600">Module tidak ditemukan</p>
          <Link to="/modules" className="text-blue-600 hover:underline mt-2 inline-block">
            Kembali ke Module
          </Link>
        </div>
      </div>
    );
  }

  const canTakeExam = module.status === 'completed' || module.completedLessons === module.totalLessons;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <Link
            to="/modules"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
          >
            <ChevronLeft className="size-5" />
            <span className="text-sm">Kembali</span>
          </Link>

          <div className="flex items-start justify-between">
            <div className="flex-1">
              <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                {module.category}
              </span>
              <h1 className="font-bold text-xl md:text-2xl mt-2">{module.title}</h1>
              <p className="text-gray-600 mt-2">{module.description}</p>

              <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock className="size-4" />
                  <span>{module.duration}</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="size-4" />
                  <span>{module.totalLessons} pertemuan</span>
                </div>
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-gray-600">Progress Keseluruhan</span>
              <span className="font-medium text-blue-600">{module.progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div
                className="bg-blue-600 h-2.5 rounded-full transition-all"
                style={{ width: `${module.progress}%` }}
              ></div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {module.completedLessons} dari {module.totalLessons} pertemuan selesai
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Lessons List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-5 border-b border-gray-200">
            <h2 className="font-semibold">Daftar Pertemuan</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {moduleLessons.map((lesson) => (
              <div
                key={lesson.id}
                className={`p-5 ${
                  lesson.isLocked
                    ? 'bg-gray-50 opacity-60'
                    : lesson.isCompleted
                    ? 'bg-green-50/30'
                    : 'hover:bg-gray-50'
                } transition-colors`}
              >
                <Link
                  to={
                    lesson.isLocked
                      ? '#'
                      : `/modules/${moduleId}/lessons/${lesson.id}`
                  }
                  className={`flex items-start gap-4 ${
                    lesson.isLocked ? 'pointer-events-none' : ''
                  }`}
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      lesson.isCompleted
                        ? 'bg-green-100'
                        : lesson.isLocked
                        ? 'bg-gray-200'
                        : 'bg-blue-100'
                    }`}
                  >
                    {lesson.isCompleted && (
                      <CheckCircle className="size-6 text-green-600" />
                    )}
                    {lesson.isLocked && <Lock className="size-6 text-gray-500" />}
                    {!lesson.isCompleted && !lesson.isLocked && (
                      <Play className="size-6 text-blue-600" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <span className="text-xs text-gray-500">Hari ke-{lesson.day}</span>
                        <p className="font-medium text-gray-900">{lesson.title}</p>
                      </div>
                      {lesson.isCompleted && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full flex-shrink-0">
                          Selesai
                        </span>
                      )}
                      {lesson.isLocked && (
                        <span className="px-2 py-1 bg-gray-200 text-gray-600 text-xs rounded-full flex-shrink-0">
                          Terkunci
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                      <div className="flex items-center gap-1">
                        <BookOpen className="size-4" />
                        <span className="capitalize">{lesson.type}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="size-4" />
                        <span>{lesson.duration}</span>
                      </div>
                    </div>

                    {lesson.isLocked && lesson.scheduledDate && (
                      <p className="text-xs text-gray-500 mt-2">
                        Terbuka pada:{' '}
                        {new Date(lesson.scheduledDate).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    )}
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Final Exam */}
        {canTakeExam && (
          <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="size-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-1">Ujian Akhir Module</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Selesaikan ujian akhir untuk mendapatkan sertifikat
                </p>
                <Link
                  to={`/modules/${moduleId}/exam`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm font-medium"
                >
                  <Award className="size-4" />
                  Mulai Ujian Akhir
                </Link>
              </div>
            </div>
          </div>
        )}

        {!canTakeExam && (
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <Lock className="size-6 text-gray-400 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Ujian Akhir Terkunci</h3>
                <p className="text-sm text-gray-600">
                  Selesaikan semua pertemuan untuk membuka ujian akhir
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
