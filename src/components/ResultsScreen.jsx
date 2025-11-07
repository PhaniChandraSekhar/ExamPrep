import { useState, useEffect } from 'react';
import { Trophy, Target, CheckCircle2, XCircle, FileText, BookOpen, Sparkles, TrendingUp, Award } from 'lucide-react';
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/20">
      <div className="container mx-auto px-6 py-12 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-3xl mb-6 shadow-2xl">
            <Trophy className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-3">
            Exam Results
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Here's your detailed performance analysis
          </p>
        </div>

        {/* Subject Filter */}
        <div className="flex justify-center mb-8 fade-in">
          <div className="inline-flex bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-1.5 border border-gray-200 dark:border-gray-700">
            {subjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  selectedSubject === subject
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950/30 dark:to-indigo-900/30 border-indigo-200 dark:border-indigo-800 fade-in">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 flex items-center justify-center shadow-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
              <span className="text-4xl font-bold text-indigo-600 dark:text-indigo-400">{stats.score}</span>
            </div>
            <p className="text-sm font-semibold text-indigo-900 dark:text-indigo-200">Score</p>
            <p className="text-xs text-indigo-600 dark:text-indigo-400">out of {stats.total}</p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/30 border-emerald-200 dark:border-emerald-800 fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 to-emerald-700 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">{stats.correct}</span>
            </div>
            <p className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">Correct</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400">{stats.accuracy}% accuracy</p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950/30 dark:to-red-900/30 border-red-200 dark:border-red-800 fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg">
                <XCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-4xl font-bold text-red-600 dark:text-red-400">{stats.incorrect}</span>
            </div>
            <p className="text-sm font-semibold text-red-900 dark:text-red-200">Incorrect</p>
            <p className="text-xs text-red-600 dark:text-red-400">needs review</p>
          </div>

          <div className="card p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800/30 dark:to-gray-700/30 border-gray-200 dark:border-gray-700 fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center shadow-lg">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <span className="text-4xl font-bold text-gray-600 dark:text-gray-400">{stats.notAttempted}</span>
            </div>
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-200">Skipped</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">unattempted</p>
          </div>
        </div>

        {/* Performance Overview */}
        <div className="card p-8 mb-8 fade-in" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Performance Overview</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Accuracy</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{stats.accuracy}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-1000"
                  style={{ width: `${stats.accuracy}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Attempted</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{((stats.attempted / stats.total) * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="h-full bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full transition-all duration-1000"
                  style={{ width: `${(stats.attempted / stats.total) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-700 dark:text-gray-300">Success Rate</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-400">{((stats.correct / stats.total) * 100).toFixed(0)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="h-full bg-gradient-to-r from-emerald-600 to-green-600 rounded-full transition-all duration-1000"
                  style={{ width: `${(stats.correct / stats.total) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Performance Report */}
        <div className="card p-8 mb-8 fade-in" style={{ animationDelay: '0.5s' }}>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">AI Performance Analysis</h2>
          </div>

          {isGeneratingReport ? (
            <div className="flex flex-col items-center justify-center py-16">
              <div className="relative w-16 h-16 mb-6">
                <div className="absolute inset-0 border-4 border-indigo-200 dark:border-indigo-900 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-indigo-600 dark:border-t-indigo-400 rounded-full animate-spin"></div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 font-medium">AI is analyzing your performance...</p>
            </div>
          ) : performanceReport ? (
            <div className="prose prose-indigo dark:prose-invert max-w-none">
              <div className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                {performanceReport}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400 mb-4">Failed to generate performance report</p>
              <button
                onClick={generateReport}
                className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-semibold"
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 fade-in" style={{ animationDelay: '0.6s' }}>
          <button
            onClick={startReview}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
          >
            <BookOpen className="w-5 h-5" />
            <span>Review Answers</span>
          </button>
          <button
            onClick={resetExam}
            className="flex items-center gap-3 px-8 py-4 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl font-bold border-2 border-gray-200 dark:border-gray-700 hover:border-indigo-500 transition-all shadow-lg hover:shadow-xl"
          >
            <Award className="w-5 h-5" />
            <span>Take New Test</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultsScreen;
