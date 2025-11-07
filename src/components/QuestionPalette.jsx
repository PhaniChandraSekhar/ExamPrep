import { CheckCircle2, Circle, Flag, FileCheck } from 'lucide-react';
import { useExam } from '../contexts/ExamContext';

const QuestionPalette = () => {
  const {
    questions,
    currentQuestionIndex,
    setCurrentQuestionIndex,
    getQuestionStatus,
    answers,
    markedForReview,
    submitExam,
  } = useExam();

  const getStatusColor = (status) => {
    switch (status) {
      case 'answered':
        return 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-md hover:shadow-lg';
      case 'marked':
        return 'bg-gradient-to-br from-amber-500 to-amber-600 text-white shadow-md hover:shadow-lg';
      case 'answered-marked':
        return 'bg-gradient-to-br from-purple-500 to-purple-600 text-white shadow-md hover:shadow-lg';
      case 'not-answered':
      default:
        return 'bg-gray-100 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700';
    }
  };

  const getSubjectQuestions = (subject) => {
    return questions
      .map((q, index) => ({ ...q, index }))
      .filter(q => q.subject === subject);
  };

  const subjects = [
    { name: 'Physics', color: 'blue' },
    { name: 'Chemistry', color: 'emerald' },
    { name: 'Mathematics', color: 'purple' }
  ];

  const stats = {
    answered: answers.filter(a => a !== null).length,
    notAnswered: answers.filter(a => a === null).length,
    marked: markedForReview.filter(m => m).length,
  };

  const completionPercentage = ((stats.answered / questions.length) * 100).toFixed(0);

  return (
    <div className="card p-6 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto fade-in">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
          <FileCheck className="w-4 h-4 text-white" />
        </div>
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Question Palette
        </h2>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">Progress</span>
          <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-indigo-100 dark:bg-indigo-900/30 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${completionPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/50">
          <div className="flex items-center gap-2 mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              {stats.answered}
            </div>
          </div>
          <div className="text-xs font-medium text-emerald-600 dark:text-emerald-500">Answered</div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl border border-gray-200 dark:border-gray-600">
          <div className="flex items-center gap-2 mb-1">
            <Circle className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">
              {stats.notAnswered}
            </div>
          </div>
          <div className="text-xs font-medium text-gray-600 dark:text-gray-400">Remaining</div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-100 dark:border-amber-900/50 col-span-2">
          <div className="flex items-center gap-2 mb-1">
            <Flag className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <div className="text-2xl font-bold text-amber-700 dark:text-amber-400">
              {stats.marked}
            </div>
            <span className="text-xs font-medium text-amber-600 dark:text-amber-500 ml-auto">
              Marked for Review
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-200 dark:border-gray-600">
        <div className="text-xs font-bold text-gray-700 dark:text-gray-300 mb-3">Legend</div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600"></div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">Answered</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600"></div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">Marked</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600"></div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">Both</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600"></div>
            <span className="text-gray-700 dark:text-gray-300 font-medium">Not Done</span>
          </div>
        </div>
      </div>

      {/* Questions by Subject */}
      <div className="space-y-5">
        {subjects.map((subject) => {
          const subjectQuestions = getSubjectQuestions(subject.name);
          const answered = subjectQuestions.filter(q => answers[q.index] !== null).length;

          return (
            <div key={subject.name}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">
                  {subject.name}
                </h3>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
                  {answered}/{subjectQuestions.length}
                </span>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {subjectQuestions.map(({ index }) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`relative w-full aspect-square rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                      getStatusColor(getQuestionStatus(index))
                    } ${
                      currentQuestionIndex === index
                        ? 'ring-4 ring-indigo-600 ring-offset-2 dark:ring-offset-gray-800 scale-110'
                        : 'hover:scale-105'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Submit Button */}
      <button
        onClick={() => {
          if (window.confirm('Are you sure you want to submit the exam? You cannot change your answers after submission.')) {
            submitExam();
          }
        }}
        className="w-full mt-6 bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-xl font-bold hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
      >
        Submit Exam
      </button>
    </div>
  );
};

export default QuestionPalette;
