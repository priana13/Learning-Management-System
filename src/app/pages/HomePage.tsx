import { Link } from "react-router";
import { ChevronRight, BookOpen, Clock, CheckCircle, Bell, Calendar } from "lucide-react";
import { myModules, lessons, announcements } from "../data/mockData";

export function HomePage() {
  // Get today's lesson (first incomplete lesson)
  const todayLesson = lessons.find((l) => !l.isCompleted && !l.isLocked);
  const activeModule = myModules.find((m) => m.status === 'active');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Desktop */}
      <div className="hidden md:block bg-white border-b border-gray-200 px-6 py-4">
        <h1 className="font-bold text-2xl">Dashboard</h1>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Banner */}
        <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
          <div className="relative p-6 md:p-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-blue-100 text-sm mb-2">Selamat Datang, Budi!</p>
                <h2 className="text-white font-bold text-xl md:text-2xl mb-2">
                  Terus Kembangkan Potensimu
                </h2>
                <p className="text-blue-100 text-sm md:text-base mb-4">
                  Konsistensi adalah kunci kesuksesan dalam pembelajaran
                </p>
              </div>
              <Bell className="size-6 text-white" />
            </div>
          </div>
        </div>

        {/* Today's Lesson */}
        {todayLesson && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="size-5 text-blue-600" />
              <h3 className="font-semibold">Materi Hari Ini</h3>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500 mb-1">Hari ke-{todayLesson.day}</p>
                <p className="font-medium text-gray-900">{todayLesson.title}</p>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <BookOpen className="size-4" />
                  <span className="capitalize">{todayLesson.type}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="size-4" />
                  <span>{todayLesson.duration}</span>
                </div>
              </div>

              <Link
                to={`/modules/${todayLesson.moduleId}/lessons/${todayLesson.id}`}
                className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors mt-4"
              >
                Mulai Belajar
              </Link>
            </div>
          </div>
        )}

        {!todayLesson && activeModule && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5">
            <div className="flex items-center gap-3">
              <CheckCircle className="size-6 text-green-600 flex-shrink-0" />
              <div>
                <p className="font-medium text-green-900">Materi Hari Ini Selesai!</p>
                <p className="text-sm text-green-700 mt-1">
                  Kamu sudah menyelesaikan materi hari ini. Lanjutkan besok!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Active Module Progress */}
        {activeModule && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Module Aktif</h3>
              <Link
                to={`/modules/${activeModule.id}`}
                className="text-blue-600 text-sm flex items-center gap-1 hover:underline"
              >
                Lihat Detail
                <ChevronRight className="size-4" />
              </Link>
            </div>

            <div className="space-y-4">
              <div>
                <p className="font-medium text-gray-900 mb-1">{activeModule.title}</p>
                <p className="text-sm text-gray-600">{activeModule.category}</p>
              </div>

              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium text-blue-600">{activeModule.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div
                    className="bg-blue-600 h-2.5 rounded-full transition-all"
                    style={{ width: `${activeModule.progress}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {activeModule.completedLessons} dari {activeModule.totalLessons} pertemuan selesai
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {myModules.filter((m) => m.status === 'active').length}
            </div>
            <p className="text-sm text-gray-600">Module Aktif</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {myModules.filter((m) => m.status === 'completed').length}
            </div>
            <p className="text-sm text-gray-600">Module Selesai</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {lessons.filter((l) => l.isCompleted).length}
            </div>
            <p className="text-sm text-gray-600">Materi Selesai</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="text-3xl font-bold text-orange-600 mb-1">
              {lessons.filter((l) => !l.isCompleted && !l.isLocked).length}
            </div>
            <p className="text-sm text-gray-600">Materi Tersedia</p>
          </div>
        </div>

        {/* Announcements & Updates */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Informasi & Update Kegiatan</h3>
          </div>

          <div className="space-y-3">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="flex gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    announcement.type === 'training'
                      ? 'bg-blue-100'
                      : announcement.type === 'event'
                      ? 'bg-purple-100'
                      : 'bg-orange-100'
                  }`}
                >
                  {announcement.type === 'training' && (
                    <BookOpen
                      className={`size-6 ${
                        announcement.type === 'training' ? 'text-blue-600' : ''
                      }`}
                    />
                  )}
                  {announcement.type === 'event' && (
                    <Calendar className="size-6 text-purple-600" />
                  )}
                  {announcement.type === 'info' && (
                    <Bell className="size-6 text-orange-600" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 mb-1">{announcement.title}</p>
                  <p className="text-sm text-gray-600 mb-2">{announcement.description}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(announcement.date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
