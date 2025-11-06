import { useState } from 'react';
import { GraduationCap, Sparkles, Clock, BookOpen } from 'lucide-react';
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <GraduationCap className="w-16 h-16 text-blue-600 dark:text-blue-400" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              ExamPrep
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              AI-Powered JEE & IIT Entrance Exam Preparation
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
            <div className="flex items-center mb-6">
              <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-2" />
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Start Your Mock Test
              </h2>
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex items-start space-x-3">
                <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">90 Questions</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    30 each in Physics, Chemistry & Math
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">3 Hours</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Realistic exam time limit
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Sparkles className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">AI-Generated</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Unique questions every time
                  </p>
                </div>
              </div>
            </div>

            {/* Difficulty Selection */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-900 dark:text-white mb-3">
                Select Difficulty Level
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['Easy', 'Medium', 'Hard'].map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      difficulty === level
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
              </div>
            )}

            {/* Start Button */}
            <button
              onClick={handleStartExam}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating Questions...
                </span>
              ) : (
                'Start Mock Test'
              )}
            </button>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
            <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-3">
              What to Expect:
            </h3>
            <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-300">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>AI will generate 90 fresh, unique questions tailored to your selected difficulty</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Full exam simulation with timer and question navigation palette</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Detailed performance analysis and AI-generated study recommendations</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Interactive review mode with AI Tutor to clarify any doubts</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;
