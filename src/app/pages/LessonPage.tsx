import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { ChevronLeft, Video, FileText, Headphones, FileDown, CheckCircle } from "lucide-react";
import { lessons } from "../data/mockData";

export function LessonPage() {
  const { moduleId, lessonId } = useParams();
  const navigate = useNavigate();
  const lesson = lessons.find((l) => l.id === lessonId);
  const [completed, setCompleted] = useState(lesson?.isCompleted || false);

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-600">Materi tidak ditemukan</p>
          <Link
            to={`/modules/${moduleId}`}
            className="text-blue-600 hover:underline mt-2 inline-block"
          >
            Kembali ke Module
          </Link>
        </div>
      </div>
    );
  }

  const handleComplete = () => {
    setCompleted(true);
    // Navigate to quiz after a short delay
    setTimeout(() => {
      navigate(`/modules/${moduleId}/lessons/${lessonId}/quiz`);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4">
          <Link
            to={`/modules/${moduleId}`}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2"
          >
            <ChevronLeft className="size-5" />
            <span className="text-sm">Kembali ke Module</span>
          </Link>

          <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
            <span>Hari ke-{lesson.day}</span>
            <span>•</span>
            <span className="capitalize">{lesson.type}</span>
          </div>

          <h1 className="font-bold text-xl md:text-2xl">{lesson.title}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-4 md:p-6 space-y-6">
        {/* Video Content */}
        {lesson.type === 'video' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="aspect-video bg-gray-900 flex items-center justify-center">
              <div className="text-center text-white">
                <Video className="size-16 mx-auto mb-4 opacity-50" />
                <p className="text-sm opacity-75">Video Player</p>
                <p className="text-xs opacity-50 mt-1">{lesson.videoUrl}</p>
              </div>
            </div>
          </div>
        )}

        {/* Audio Content */}
        {lesson.type === 'audio' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Headphones className="size-10 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600 mb-4">Audio Player</p>
              <div className="max-w-md mx-auto">
                <div className="flex items-center gap-4">
                  <button className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700">
                    ▶
                  </button>
                  <div className="flex-1 bg-gray-200 h-2 rounded-full">
                    <div className="bg-blue-600 h-2 rounded-full w-1/3"></div>
                  </div>
                  <span className="text-sm text-gray-600">{lesson.duration}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PDF Content */}
        {lesson.type === 'pdf' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="size-10 text-red-600" />
              </div>
              <p className="font-medium text-gray-900 mb-2">Dokumen PDF</p>
              <p className="text-sm text-gray-600 mb-4">{lesson.pdfUrl}</p>
              <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                <FileDown className="size-4" />
                Download PDF
              </button>
            </div>
          </div>
        )}

        {/* Text Content */}
        {lesson.type === 'text' && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
            <div className="prose prose-sm md:prose-base max-w-none">
              {lesson.content.split('\n').map((paragraph, index) => {
                // Simple markdown-like parsing
                if (paragraph.startsWith('## ')) {
                  return (
                    <h2 key={index} className="font-semibold text-xl mt-6 mb-3">
                      {paragraph.replace('## ', '')}
                    </h2>
                  );
                }
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return (
                    <p key={index} className="font-semibold mb-2">
                      {paragraph.replace(/\*\*/g, '')}
                    </p>
                  );
                }
                if (paragraph.match(/^\d+\./)) {
                  return (
                    <p key={index} className="ml-4 mb-2">
                      {paragraph}
                    </p>
                  );
                }
                if (paragraph.trim() === '') {
                  return <div key={index} className="h-4" />;
                }
                return (
                  <p key={index} className="text-gray-700 mb-3 leading-relaxed">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>
        )}

        {/* Complete Button */}
        {!completed ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="text-center">
              <p className="text-gray-600 mb-4">
                Selesai mempelajari materi? Lanjutkan ke soal evaluasi
              </p>
              <button
                onClick={handleComplete}
                className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Tandai Selesai & Lanjut ke Soal
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <div className="flex items-center gap-3 justify-center">
              <CheckCircle className="size-6 text-green-600" />
              <p className="text-green-900 font-medium">Materi selesai dipelajari!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
