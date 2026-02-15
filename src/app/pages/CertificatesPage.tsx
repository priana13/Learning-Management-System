import { Download, Award, Calendar, CheckCircle } from "lucide-react";
import { certificates, myModules } from "../data/mockData";

export function CertificatesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4">
        <h1 className="font-bold text-xl md:text-2xl">Sertifikat</h1>
        <p className="text-sm text-gray-600 mt-1">
          Koleksi sertifikat pembelajaran yang telah kamu raih
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        {certificates.length === 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="size-10 text-gray-400" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Belum Ada Sertifikat</h3>
            <p className="text-gray-600 text-sm">
              Selesaikan module dan lulus ujian akhir untuk mendapatkan sertifikat
            </p>
          </div>
        )}

        {certificates.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {certificates.map((cert) => {
              const module = myModules.find((m) => m.id === cert.moduleId);
              
              return (
                <div
                  key={cert.id}
                  className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {/* Certificate Header */}
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-6 text-white relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-20"></div>
                    <div className="relative">
                      <Award className="size-12 mb-3" />
                      <h3 className="font-bold text-xl mb-1">Sertifikat Penyelesaian</h3>
                      <p className="text-blue-100 text-sm">
                        {module?.category || 'Professional Development'}
                      </p>
                    </div>
                  </div>

                  {/* Certificate Body */}
                  <div className="p-6">
                    <h4 className="font-semibold text-lg text-gray-900 mb-3">
                      {cert.moduleName}
                    </h4>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <CheckCircle className="size-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-gray-500">Nilai Akhir</p>
                          <p className="font-medium text-gray-900">{cert.score}/100</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-sm">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Calendar className="size-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-gray-500">Tanggal Terbit</p>
                          <p className="font-medium text-gray-900">
                            {new Date(cert.issuedDate).toLocaleDateString('id-ID', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-xs text-gray-500">No. Sertifikat</p>
                        <p className="text-sm font-mono text-gray-700 mt-1">
                          {cert.certificateNumber}
                        </p>
                      </div>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                      <Download className="size-4" />
                      Download Sertifikat
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Info Card */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <Award className="size-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Cara Mendapatkan Sertifikat
              </h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">1.</span>
                  <span>Selesaikan semua pertemuan dalam module</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">2.</span>
                  <span>Ikuti ujian akhir module</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">3.</span>
                  <span>Raih nilai minimal 70% untuk lulus</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">4.</span>
                  <span>Sertifikat akan diterbitkan otomatis</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
