import { User, Mail, Briefcase, LogOut, Settings, Bell, Shield } from "lucide-react";
import { currentUser, myModules, certificates } from "../data/mockData";
import { useNavigate } from "react-router";

export function ProfilePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Demo: redirect to login
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
        <h1 className="font-bold text-xl md:text-2xl">Profil</h1>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          {/* Cover */}
          <div className="h-24 md:h-32 bg-gradient-to-br from-blue-600 to-purple-600"></div>

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-12 md:-mt-16">
              {/* Avatar */}
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                <User className="size-12 md:size-16 text-gray-400" />
              </div>

              {/* Info */}
              <div className="flex-1 md:pb-4">
                <h2 className="font-bold text-2xl text-gray-900">{currentUser.name}</h2>
                <p className="text-gray-600">{currentUser.position}</p>
              </div>

              {/* Edit Button */}
              <button className="md:mb-4 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                Edit Profil
              </button>
            </div>

            {/* Contact Info */}
            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="size-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-medium text-gray-900">{currentUser.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="size-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Posisi</p>
                  <p className="font-medium text-gray-900">{currentUser.position}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {myModules.filter((m) => m.status === 'active').length}
            </div>
            <p className="text-sm text-gray-600">Module Aktif</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {myModules.filter((m) => m.status === 'completed').length}
            </div>
            <p className="text-sm text-gray-600">Module Selesai</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {certificates.length}
            </div>
            <p className="text-sm text-gray-600">Sertifikat</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-1">
              {myModules.reduce((acc, m) => acc + m.completedLessons, 0)}
            </div>
            <p className="text-sm text-gray-600">Materi Selesai</p>
          </div>
        </div>

        {/* Settings Menu */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-200">
          <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Settings className="size-5 text-gray-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900">Pengaturan Akun</p>
              <p className="text-sm text-gray-500">Kelola informasi pribadi dan keamanan</p>
            </div>
          </button>

          <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Bell className="size-5 text-blue-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900">Notifikasi</p>
              <p className="text-sm text-gray-500">Atur preferensi notifikasi</p>
            </div>
          </button>

          <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Shield className="size-5 text-green-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-gray-900">Privasi & Keamanan</p>
              <p className="text-sm text-gray-500">Kontrol privasi dan keamanan data</p>
            </div>
          </button>

          <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors text-red-600" onClick={handleLogout}>
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <LogOut className="size-5 text-red-600" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium">Keluar</p>
              <p className="text-sm text-red-500">Keluar dari akun</p>
            </div>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center text-sm text-gray-500">
          <p>LMS Karyawan v1.0.0</p>
          <p className="mt-1">© 2026 Perusahaan. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}