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
        return 'bg-green-500 text-white hover:bg-green-600';
      case 'marked':
        return 'bg-yellow-500 text-white hover:bg-yellow-600';
      case 'answered-marked':
        return 'bg-purple-500 text-white hover:bg-purple-600';
      case 'not-answered':
      default:
        return 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600';
    }
  };

  const getSubjectQuestions = (subject) => {
    return questions
      .map((q, index) => ({ ...q, index }))
      .filter(q => q.subject === subject);
  };

  const subjects = ['Physics', 'Chemistry', 'Mathematics'];

  const stats = {
    answered: answers.filter(a => a !== null).length,
    notAnswered: answers.filter(a => a === null).length,
    marked: markedForReview.filter(m => m).length,
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-6">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Question Palette
      </h2>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
          <div className="text-2xl font-bold text-green-700 dark:text-green-400">
            {stats.answered}
          </div>
          <div className="text-xs text-green-600 dark:text-green-500">Answered</div>
        </div>
        <div className="bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
          <div className="text-2xl font-bold text-gray-700 dark:text-gray-300">
            {stats.notAnswered}
          </div>
          <div className="text-xs text-gray-600 dark:text-gray-400">Not Answered</div>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
          <div className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">
            {stats.marked}
          </div>
          <div className="text-xs text-yellow-600 dark:text-yellow-500">Marked</div>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
          <div className="text-2xl font-bold text-blue-700 dark:text-blue-400">
            {questions.length}
          </div>
          <div className="text-xs text-blue-600 dark:text-blue-500">Total</div>
        </div>
      </div>

      {/* Legend */}
      <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">Legend:</div>
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-green-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Answered</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-yellow-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Marked for Review</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-purple-500"></div>
            <span className="text-gray-600 dark:text-gray-400">Answered & Marked</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 rounded bg-gray-300 dark:bg-gray-600"></div>
            <span className="text-gray-600 dark:text-gray-400">Not Answered</span>
          </div>
        </div>
      </div>

      {/* Questions by Subject */}
      <div className="space-y-4 max-h-[500px] overflow-y-auto">
        {subjects.map((subject) => {
          const subjectQuestions = getSubjectQuestions(subject);
          return (
            <div key={subject}>
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                {subject}
              </h3>
              <div className="grid grid-cols-6 gap-2">
                {subjectQuestions.map(({ index }) => (
                  <button
                    key={index}
                    onClick={() => setCurrentQuestionIndex(index)}
                    className={`w-full aspect-square rounded-lg flex items-center justify-center text-sm font-semibold transition-all ${
                      getStatusColor(getQuestionStatus(index))
                    } ${
                      currentQuestionIndex === index
                        ? 'ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-gray-800'
                        : ''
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
          if (window.confirm('Are you sure you want to submit the exam?')) {
            submitExam();
          }
        }}
        className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
      >
        Submit Exam
      </button>
    </div>
  );
};

export default QuestionPalette;
