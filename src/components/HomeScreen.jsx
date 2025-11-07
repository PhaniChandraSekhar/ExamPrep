import { useState } from 'react';
import { GraduationCap, Sparkles, Clock, BookOpen, Zap, Target, BarChart3 } from 'lucide-react';
import { generateQuestions, initializeGemini } from '../services/geminiService';
import { useExam } from '../contexts/ExamContext';

const HomeScreen = () => {
  const [difficulty, setDifficulty] = useState('Medium');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { startExam } = useExam();

  const handleStartExam = async () => {
    setIsLoading(true);
    setError(null);

    try {
      initializeGemini();
      const questions = await generateQuestions(difficulty);
      startExam(questions, difficulty);
    } catch (err) {
      console.error('Error generating questions:', err);
      setError(err.message || 'Failed to generate questions. Please check your API key and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: BookOpen,
      title: '90 Questions',
      description: '30 each in Physics, Chemistry & Math',
      color: 'indigo'
    },
    {
      icon: Clock,
      title: '3 Hours',
      description: 'Realistic exam time limit',
      color: 'purple'
    },
    {
      icon: Sparkles,
      title: 'AI-Generated',
      description: 'Unique questions every time',
      color: 'pink'
    },
    {
      icon: Target,
      title: 'Smart Analysis',
      description: 'Detailed performance insights',
      color: 'blue'
    },
    {
      icon: Zap,
      title: 'Instant Feedback',
      description: 'Real-time progress tracking',
      color: 'emerald'
    },
    {
      icon: BarChart3,
      title: 'AI Tutor',
      description: 'Get help on any question',
      color: 'violet'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/20">
      <div className="container mx-auto px-4 py-16 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16 slide-up">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl mb-6 shadow-lg">
            <GraduationCap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            Exam<span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Prep</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            AI-Powered JEE & IIT Entrance Exam Preparation Platform
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Main Content - Takes 2 columns */}
          <div className="lg:col-span-2 space-y-8">
            {/* Start Exam Card */}
            <div className="card p-8 fade-in">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Start Your Mock Test
                </h2>
              </div>

              {/* Difficulty Selection */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-4">
                  Select Difficulty Level
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {['Easy', 'Medium', 'Hard'].map((level) => (
                    <button
                      key={level}
                      onClick={() => setDifficulty(level)}
                      className={`relative py-4 px-4 rounded-xl font-semibold text-sm transition-all duration-200 ${
                        difficulty === level
                          ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-lg shadow-indigo-500/30 scale-105'
                          : 'bg-gray-50 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      {level}
                      {difficulty === level && (
                        <div className="absolute inset-0 rounded-xl bg-white/20"></div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-xl flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-xs font-bold">!</span>
                  </div>
                  <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
                </div>
              )}

              {/* Start Button */}
              <button
                onClick={handleStartExam}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-size-200 bg-pos-0 hover:bg-pos-100 text-white py-5 rounded-xl font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/40 transform hover:-translate-y-1"
                style={{
                  backgroundSize: '200% 100%',
                  backgroundPosition: isLoading ? '100% 0' : '0 0'
                }}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Questions with AI...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Start Mock Test
                    <span className="text-xl">→</span>
                  </span>
                )}
              </button>

              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">
                This will generate 90 unique AI-powered questions
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="card card-hover p-5 fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 flex items-center justify-center mb-4 shadow-lg`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar - Takes 1 column */}
          <div className="space-y-6">
            {/* Info Card */}
            <div className="card p-6 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 border-indigo-100 dark:border-indigo-900/50">
              <h3 className="font-bold text-indigo-900 dark:text-indigo-200 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                What to Expect
              </h3>
              <ul className="space-y-3 text-sm text-indigo-800 dark:text-indigo-300">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></div>
                  <span>90 fresh questions generated by AI tailored to your difficulty level</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></div>
                  <span>Full exam simulation with timer and question navigation</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></div>
                  <span>Comprehensive performance analysis with AI insights</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 flex-shrink-0"></div>
                  <span>Interactive review mode with AI Tutor support</span>
                </li>
              </ul>
            </div>

            {/* Stats Card */}
            <div className="card p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Exam Structure
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Physics</span>
                  <span className="font-semibold text-gray-900 dark:text-white">30 Questions</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '33.33%' }}></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Chemistry</span>
                  <span className="font-semibold text-gray-900 dark:text-white">30 Questions</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '33.33%' }}></div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Mathematics</span>
                  <span className="font-semibold text-gray-900 dark:text-white">30 Questions</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '33.33%' }}></div>
                </div>

                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">Total Duration</span>
                    <span className="font-bold text-gray-900 dark:text-white">3 Hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
