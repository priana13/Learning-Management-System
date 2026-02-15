import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { ChevronLeft, CheckCircle, XCircle } from "lucide-react";
import { lessons, questions } from "../data/mockData";

export function QuizPage() {
  const { moduleId, lessonId } = useParams();
  const navigate = useNavigate();
  const lesson = lessons.find((l) => l.id === lessonId);
  const quizQuestions = questions.filter((q) => q.lessonId === lessonId);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState<{ score: number; maxScore: number } | null>(null);

  if (!lesson || quizQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <p className="text-gray-600">Soal tidak ditemukan</p>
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

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: answer,
    }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      handleSubmit();
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleSubmit = () => {
    // Calculate score
    let score = 0;
    let maxScore = 0;

    quizQuestions.forEach((q) => {
      maxScore += q.points;
      if (q.type !== 'essay' && answers[q.id] === q.correctAnswer) {
        score += q.points;
      }
    });

    // Essay questions need manual grading, so we'll give partial points for now
    quizQuestions
      .filter((q) => q.type === 'essay')
      .forEach((q) => {
        if (answers[q.id] && answers[q.id].length > 50) {
          // Simple check: if answer exists and is long enough
          score += q.points * 0.7; // Give 70% for effort
        }
      });

    setResults({ score, maxScore });
    setShowResults(true);
  };

  const handleFinish = () => {
    navigate(`/modules/${moduleId}`);
  };

  if (showResults && results) {
    const percentage = Math.round((results.score / results.maxScore) * 100);
    const passed = percentage >= 70;

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
            <div
              className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                passed ? 'bg-green-100' : 'bg-orange-100'
              }`}
            >
              {passed ? (
                <CheckCircle className="size-10 text-green-600" />
              ) : (
                <XCircle className="size-10 text-orange-600" />
              )}
            </div>

            <h2 className="font-bold text-2xl mb-2">
              {passed ? 'Selamat!' : 'Tetap Semangat!'}
            </h2>
            <p className="text-gray-600 mb-6">
              {passed
                ? 'Kamu berhasil menyelesaikan evaluasi dengan baik'
                : 'Kamu bisa mencoba lagi untuk meningkatkan nilai'}
            </p>

            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">
                {results.score.toFixed(0)} / {results.maxScore}
              </div>
              <p className="text-gray-600">Nilai: {percentage}%</p>
            </div>

            {quizQuestions.some((q) => q.type === 'essay') && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-900">
                  📝 Jawaban essay akan direview oleh admin. Nilai final mungkin akan
                  disesuaikan.
                </p>
              </div>
            )}

            <button
              onClick={handleFinish}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Kembali ke Module
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4">
          <Link
            to={`/modules/${moduleId}/lessons/${lessonId}`}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-2"
          >
            <ChevronLeft className="size-5" />
            <span className="text-sm">Kembali ke Materi</span>
          </Link>

          <h1 className="font-bold text-xl">Evaluasi - {lesson.title}</h1>

          {/* Progress */}
          <div className="flex items-center gap-2 mt-3">
            {quizQuestions.map((_, index) => (
              <div
                key={index}
                className={`flex-1 h-1.5 rounded-full ${
                  index < currentQuestionIndex
                    ? 'bg-green-600'
                    : index === currentQuestionIndex
                    ? 'bg-blue-600'
                    : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-600 mt-2">
            Soal {currentQuestionIndex + 1} dari {quizQuestions.length}
          </p>
        </div>
      </div>

      {/* Question */}
      <div className="max-w-4xl mx-auto p-4 md:p-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
          <div className="mb-6">
            <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
              {currentQuestion.type === 'multiple-choice' && 'Pilihan Ganda'}
              {currentQuestion.type === 'true-false' && 'Benar / Salah'}
              {currentQuestion.type === 'essay' && 'Essay'}
            </span>
            <span className="ml-3 text-sm text-gray-600">
              {currentQuestion.points} poin
            </span>
          </div>

          <h2 className="font-semibold text-lg md:text-xl mb-6">
            {currentQuestion.question}
          </h2>

          {/* Multiple Choice & True/False */}
          {(currentQuestion.type === 'multiple-choice' ||
            currentQuestion.type === 'true-false') && (
            <div className="space-y-3">
              {currentQuestion.options?.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    answers[currentQuestion.id] === option
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQuestion.id] === option
                          ? 'border-blue-600 bg-blue-600'
                          : 'border-gray-300'
                      }`}
                    >
                      {answers[currentQuestion.id] === option && (
                        <div className="w-2 h-2 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-900">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Essay */}
          {currentQuestion.type === 'essay' && (
            <div>
              <textarea
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswer(e.target.value)}
                placeholder="Tulis jawaban Anda di sini..."
                className="w-full h-48 p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                {answers[currentQuestion.id]?.length || 0} karakter
              </p>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
              disabled={currentQuestionIndex === 0}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Sebelumnya
            </button>

            <button
              onClick={handleNext}
              disabled={!answers[currentQuestion.id]}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {isLastQuestion ? 'Submit' : 'Selanjutnya'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
