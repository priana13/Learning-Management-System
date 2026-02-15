import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { ChevronLeft, Award, CheckCircle, AlertCircle } from "lucide-react";
import { myModules } from "../data/mockData";

export function ExamPage() {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const module = myModules.find((m) => m.id === moduleId);

  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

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

  const handleStart = () => {
    setStarted(true);
  };

  const handleSubmit = () => {
    // Simulate exam completion with random score
    const examScore = Math.floor(Math.random() * 30) + 70; // 70-100
    setScore(examScore);
    setCompleted(true);
  };

  const handleFinish = () => {
    navigate('/certificates');
  };

  // Not started yet - show instructions
  if (!started) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 md:px-6 py-4">
            <Link
              to={`/modules/${moduleId}`}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2"
            >
              <ChevronLeft className="size-5" />
              <span className="text-sm">Kembali ke Module</span>
            </Link>
            <h1 className="font-bold text-xl md:text-2xl">Ujian Akhir - {module.title}</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-4 md:p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="size-10 text-purple-600" />
              </div>
              <h2 className="font-bold text-2xl mb-2">Ujian Akhir Module</h2>
              <p className="text-gray-600">
                Uji pemahamanmu terhadap seluruh materi yang telah dipelajari
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-blue-900 mb-3">Informasi Ujian:</h3>
              <ul className="space-y-2 text-sm text-blue-900">
                <li className="flex items-start gap-2">
                  <CheckCircle className="size-5 flex-shrink-0 mt-0.5" />
                  <span>Waktu ujian: 60 menit</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="size-5 flex-shrink-0 mt-0.5" />
                  <span>Total soal: 30 soal (Pilihan ganda & Essay)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="size-5 flex-shrink-0 mt-0.5" />
                  <span>Passing grade: 70%</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="size-5 flex-shrink-0 mt-0.5" />
                  <span>Sertifikat akan diterbitkan otomatis jika lulus</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-8">
              <div className="flex items-start gap-3">
                <AlertCircle className="size-5 text-orange-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-orange-900">
                  <p className="font-semibold mb-1">Perhatian:</p>
                  <p>
                    Pastikan koneksi internet stabil. Ujian tidak dapat di-pause dan harus
                    diselesaikan dalam satu sesi.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="w-full py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium text-lg"
            >
              Mulai Ujian
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Completed - show results
  if (completed && score !== null) {
    const passed = score >= 70;

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
            <div
              className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${
                passed ? 'bg-green-100' : 'bg-orange-100'
              }`}
            >
              {passed ? (
                <Award className="size-12 text-green-600" />
              ) : (
                <AlertCircle className="size-12 text-orange-600" />
              )}
            </div>

            <h2 className="font-bold text-2xl mb-2">
              {passed ? 'Selamat! Kamu Lulus!' : 'Belum Lulus'}
            </h2>
            <p className="text-gray-600 mb-6">
              {passed
                ? 'Kamu berhasil menyelesaikan ujian akhir dengan nilai yang memuaskan'
                : 'Nilai kamu belum mencapai passing grade. Tetap semangat!'}
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="text-5xl font-bold text-purple-600 mb-2">{score}</div>
              <p className="text-gray-600">Nilai Ujian Akhir</p>
            </div>

            {passed && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-green-900 font-medium mb-1">
                  🎉 Sertifikat sudah diterbitkan!
                </p>
                <p className="text-xs text-green-700">
                  Sertifikat dapat diakses di menu Sertifikat
                </p>
              </div>
            )}

            {!passed && (
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-orange-900">
                  Kamu dapat mengulang ujian setelah mereview kembali materi pembelajaran
                </p>
              </div>
            )}

            <button
              onClick={handleFinish}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {passed ? 'Lihat Sertifikat' : 'Kembali ke Module'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // In progress - simplified exam interface
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="font-bold text-xl">Ujian Akhir</h1>
            <div className="text-right">
              <p className="text-sm text-gray-600">Sisa Waktu</p>
              <p className="font-bold text-lg text-purple-600">58:45</p>
            </div>
          </div>

          <div className="flex items-center gap-1 mt-3">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className={`flex-1 h-1.5 rounded-full ${
                  i < 5 ? 'bg-green-600' : i === 5 ? 'bg-blue-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">Soal 6 dari 30</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <div className="mb-6">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
              Pilihan Ganda
            </span>
            <span className="ml-3 text-sm text-gray-600">3 poin</span>
          </div>

          <h2 className="font-semibold text-lg md:text-xl mb-6">
            Contoh soal ujian akhir akan ditampilkan di sini...
          </h2>

          <div className="space-y-3 mb-8">
            {['Option A', 'Option B', 'Option C', 'Option D'].map((option, index) => (
              <button
                key={index}
                className="w-full text-left p-4 rounded-lg border-2 border-gray-200 hover:border-gray-300 bg-white transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                  <span className="text-gray-900">{option}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-center pt-6 border-t border-gray-200">
            <button
              onClick={handleSubmit}
              className="px-8 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              Submit Ujian (Demo)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
