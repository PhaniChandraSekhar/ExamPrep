import { useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, Flag, AlertCircle } from 'lucide-react';
import { useExam } from '../contexts/ExamContext';
import QuestionPalette from './QuestionPalette';

const ExamScreen = () => {
  const {
    questions,
    answers,
    currentQuestionIndex,
    timeRemaining,
    setCurrentQuestionIndex,
    setTimeRemaining,
    submitAnswer,
    clearAnswer,
    toggleMarkForReview,
    submitExam,
    markedForReview,
  } = useExam();

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex];
  const isMarkedForReview = markedForReview[currentQuestionIndex];

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [setTimeRemaining, submitExam]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleOptionSelect = (option) => {
    submitAnswer(currentQuestionIndex, option);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (window.confirm('Are you sure you want to submit the exam? You cannot change your answers after submission.')) {
      submitExam();
    }
  };

  const getSubjectColor = (subject) => {
    switch (subject) {
      case 'Physics':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Chemistry':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Mathematics':
        return 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      default:
        return 'bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700';
    }
  };

  const isLowTime = timeRemaining < 600; // 10 minutes

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      {/* Enhanced Header */}
      <div className="bg-white dark:bg-gray-800 shadow-md border-b border-gray-200 dark:border-gray-700/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  JEE Mock Test
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </p>
              </div>
            </div>

            <div className={`flex items-center gap-3 px-5 py-3 rounded-xl font-mono font-bold text-lg shadow-lg transition-all ${
              isLowTime
                ? 'bg-gradient-to-r from-red-500 to-red-600 text-white animate-pulse'
                : 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white'
            }`}>
              <Clock className="w-5 h-5" />
              <span>{formatTime(timeRemaining)}</span>
            </div>
          </div>

          {/* Low time warning */}
          {isLowTime && (
            <div className="mt-3 flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400" />
              <span className="text-sm text-red-800 dark:text-red-200 font-medium">
                Less than 10 minutes remaining!
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Question Panel */}
          <div className="lg:col-span-2">
            <div className="card p-8 fade-in">
              {/* Question Header */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <span className={`px-4 py-1.5 rounded-xl text-sm font-semibold border ${getSubjectColor(currentQuestion.subject)}`}>
                    {currentQuestion.subject}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs font-medium">
                    {currentQuestion.difficulty}
                  </span>
                </div>
                <button
                  onClick={() => toggleMarkForReview(currentQuestionIndex)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                    isMarkedForReview
                      ? 'bg-amber-50 text-amber-700 border-2 border-amber-400 dark:bg-amber-900/20 dark:text-amber-300 dark:border-amber-600 shadow-md'
                      : 'bg-gray-50 text-gray-600 border-2 border-gray-200 dark:bg-gray-700/50 dark:text-gray-400 dark:border-gray-600 hover:border-amber-400'
                  }`}
                >
                  <Flag className="w-4 h-4" fill={isMarkedForReview ? 'currentColor' : 'none'} />
                  <span>{isMarkedForReview ? 'Marked' : 'Mark'}</span>
                </button>
              </div>

              {/* Question Text */}
              <div className="mb-8">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center font-bold text-indigo-700 dark:text-indigo-300">
                    Q
                  </div>
                  <p className="flex-1 text-lg text-gray-900 dark:text-white leading-relaxed pt-1">
                    {currentQuestion.question}
                  </p>
                </div>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-8">
                {Object.entries(currentQuestion.options).map(([key, value]) => (
                  <button
                    key={key}
                    onClick={() => handleOptionSelect(key)}
                    className={`w-full text-left p-5 rounded-xl border-2 transition-all duration-200 group ${
                      currentAnswer === key
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 dark:border-indigo-500 shadow-lg shadow-indigo-500/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-700 bg-white dark:bg-gray-800/50 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-bold text-base transition-all ${
                        currentAnswer === key
                          ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-lg'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/30'
                      }`}>
                        {key}
                      </div>
                      <span className="flex-1 text-gray-900 dark:text-white pt-2">
                        {value}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex gap-3">
                  <button
                    onClick={handlePrevious}
                    disabled={currentQuestionIndex === 0}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    onClick={() => clearAnswer(currentQuestionIndex)}
                    disabled={!currentAnswer}
                    className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    Clear
                  </button>
                </div>
                <div className="flex gap-3">
                  {currentQuestionIndex === questions.length - 1 ? (
                    <button
                      onClick={handleSubmit}
                      className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      Submit Exam
                    </button>
                  ) : (
                    <button
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 text-white hover:from-indigo-700 hover:to-indigo-800 transition-all font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Question Palette */}
          <div className="lg:col-span-1">
            <QuestionPalette />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamScreen;
