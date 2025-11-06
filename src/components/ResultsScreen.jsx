import { useState, useEffect } from 'react';
import { Trophy, Target, CheckCircle, XCircle, TrendingUp, BookOpen, Sparkles } from 'lucide-react';
import { useExam } from '../contexts/ExamContext';
import { generatePerformanceReport } from '../services/geminiService';

const ResultsScreen = () => {
  const {
    questions,
    answers,
    startReview,
    resetExam,
    performanceReport,
    setPerformanceReport,
  } = useExam();

  const [selectedSubject, setSelectedSubject] = useState('All');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);

  useEffect(() => {
    // Auto-generate performance report on mount
    if (!performanceReport) {
      generateReport();
    }
  }, []);

  const generateReport = async () => {
    setIsGeneratingReport(true);
    try {
      const report = await generatePerformanceReport(answers, questions);
      setPerformanceReport(report);
    } catch (error) {
      console.error('Error generating performance report:', error);
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const calculateStats = (subject = 'All') => {
    let filteredQuestions = questions;
    let filteredAnswers = answers;

    if (subject !== 'All') {
      filteredQuestions = questions.filter((q) => q.subject === subject);
      filteredAnswers = questions.map((q, i) => (q.subject === subject ? answers[i] : null)).filter((a, i) => questions[i].subject === subject);
    }

    const total = filteredQuestions.length;
    const attempted = filteredAnswers.filter((a) => a !== null).length;
    const correct = filteredAnswers.filter((a, i) => a && a === filteredQuestions[i].correctAnswer).length;
    const incorrect = attempted - correct;
    const notAttempted = total - attempted;
    const accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(1) : 0;
    const score = correct;

    return { total, attempted, correct, incorrect, notAttempted, accuracy, score };
  };

  const stats = calculateStats(selectedSubject);

  const subjects = ['All', 'Physics', 'Chemistry', 'Mathematics'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <Trophy className="w-16 h-16 text-yellow-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Exam Results
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Here's how you performed on the mock test
            </p>
          </div>

          {/* Subject Filter */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex bg-white dark:bg-gray-800 rounded-xl shadow-md p-1">
              {subjects.map((subject) => (
                <button
                  key={subject}
                  onClick={() => setSelectedSubject(subject)}
                  className={`px-6 py-2 rounded-lg font-medium transition-all ${
                    selectedSubject === subject
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {subject}
                </button>
              ))}
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <Target className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <span className="text-3xl font-bold text-gray-900 dark:text-white">
                  {stats.score}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Score</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">out of {stats.total}</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                <span className="text-3xl font-bold text-green-600 dark:text-green-400">
                  {stats.correct}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Correct</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">{stats.accuracy}% accuracy</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                <span className="text-3xl font-bold text-red-600 dark:text-red-400">
                  {stats.incorrect}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Incorrect</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">needs review</p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                <span className="text-3xl font-bold text-purple-600 dark:text-purple-400">
                  {stats.notAttempted}
                </span>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Unattempted</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">skipped questions</p>
            </div>
          </div>

          {/* AI Performance Report */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-center mb-6">
              <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                AI Performance Analysis
              </h2>
            </div>

            {isGeneratingReport ? (
              <div className="flex flex-col items-center justify-center py-12">
                <svg className="animate-spin h-12 w-12 text-blue-600 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-gray-600 dark:text-gray-400">
                  AI is analyzing your performance...
                </p>
              </div>
            ) : performanceReport ? (
              <div className="prose dark:prose-invert max-w-none">
                <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {performanceReport}
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Failed to generate performance report
                </p>
                <button
                  onClick={generateReport}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={startReview}
              className="flex items-center space-x-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              <BookOpen className="w-5 h-5" />
              <span>Review Answers</span>
            </button>
            <button
              onClick={resetExam}
              className="flex items-center space-x-2 px-8 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              <span>Take New Test</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
