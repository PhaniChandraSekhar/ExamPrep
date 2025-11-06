import { useState } from 'react';
import { ChevronLeft, ChevronRight, BookmarkPlus, BookmarkCheck, MessageCircle, Send, X, CheckCircle, XCircle } from 'lucide-react';
import { useExam } from '../contexts/ExamContext';
import { askTutor } from '../services/geminiService';

const ReviewScreen = () => {
  const {
    questions,
    answers,
    currentQuestionIndex,
    bookmarkedQuestions,
    setCurrentQuestionIndex,
    toggleBookmark,
    resetExam,
  } = useExam();

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [userMessage, setUserMessage] = useState('');
  const [isLoadingResponse, setIsLoadingResponse] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const userAnswer = answers[currentQuestionIndex];
  const isCorrect = userAnswer === currentQuestion.correctAnswer;
  const isBookmarked = bookmarkedQuestions.includes(currentQuestionIndex);

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setChatMessages([]);
      setChatOpen(false);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
      setChatMessages([]);
      setChatOpen(false);
    }
  };

  const handleSendMessage = async () => {
    if (!userMessage.trim()) return;

    const newMessage = { role: 'user', content: userMessage };
    setChatMessages([...chatMessages, newMessage]);
    setUserMessage('');
    setIsLoadingResponse(true);

    try {
      const response = await askTutor(currentQuestion, userMessage, chatMessages);
      setChatMessages([...chatMessages, newMessage, { role: 'assistant', content: response }]);
    } catch (error) {
      console.error('Error asking tutor:', error);
      setChatMessages([
        ...chatMessages,
        newMessage,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        },
      ]);
    } finally {
      setIsLoadingResponse(false);
    }
  };

  const getSubjectColor = (subject) => {
    switch (subject) {
      case 'Physics':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Chemistry':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Mathematics':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Answer Review
            </h1>
            <button
              onClick={resetExam}
              className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Exit Review
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            {/* Question Header */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
                  Question {currentQuestionIndex + 1} of {questions.length}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSubjectColor(currentQuestion.subject)}`}>
                  {currentQuestion.subject}
                </span>
                {isCorrect ? (
                  <span className="flex items-center space-x-1 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-xs font-semibold">
                    <CheckCircle className="w-4 h-4" />
                    <span>Correct</span>
                  </span>
                ) : userAnswer ? (
                  <span className="flex items-center space-x-1 px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full text-xs font-semibold">
                    <XCircle className="w-4 h-4" />
                    <span>Incorrect</span>
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-full text-xs font-semibold">
                    Not Attempted
                  </span>
                )}
              </div>
              <button
                onClick={() => toggleBookmark(currentQuestionIndex)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg transition-colors ${
                  isBookmarked
                    ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                }`}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <BookmarkPlus className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">
                  {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                </span>
              </button>
            </div>

            {/* Question Text */}
            <div className="mb-6">
              <p className="text-lg text-gray-900 dark:text-white leading-relaxed">
                {currentQuestion.question}
              </p>
            </div>

            {/* Options */}
            <div className="space-y-3 mb-6">
              {Object.entries(currentQuestion.options).map(([key, value]) => {
                const isUserAnswer = userAnswer === key;
                const isCorrectAnswer = currentQuestion.correctAnswer === key;

                let className = 'w-full text-left p-4 rounded-lg border-2 ';
                if (isCorrectAnswer) {
                  className += 'border-green-500 bg-green-50 dark:bg-green-900/30';
                } else if (isUserAnswer && !isCorrect) {
                  className += 'border-red-500 bg-red-50 dark:bg-red-900/30';
                } else {
                  className += 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800';
                }

                return (
                  <div key={key} className={className}>
                    <div className="flex items-start space-x-3">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
                        isCorrectAnswer
                          ? 'bg-green-600 text-white'
                          : isUserAnswer && !isCorrect
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                      }`}>
                        {key}
                      </div>
                      <div className="flex-1">
                        <span className="text-gray-900 dark:text-white">{value}</span>
                        {isCorrectAnswer && (
                          <span className="ml-2 text-green-600 dark:text-green-400 text-sm font-semibold">
                            (Correct Answer)
                          </span>
                        )}
                        {isUserAnswer && !isCorrect && (
                          <span className="ml-2 text-red-600 dark:text-red-400 text-sm font-semibold">
                            (Your Answer)
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Explanation */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
              <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                Explanation:
              </h3>
              <p className="text-blue-800 dark:text-blue-300 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>

            {/* AI Tutor Section */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
              <button
                onClick={() => setChatOpen(!chatOpen)}
                className="flex items-center space-x-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Ask AI Tutor</span>
              </button>

              {chatOpen && (
                <div className="mt-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      AI Tutor Chat
                    </h3>
                    <button
                      onClick={() => setChatOpen(false)}
                      className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Chat Messages */}
                  <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                    {chatMessages.length === 0 ? (
                      <p className="text-sm text-gray-600 dark:text-gray-400 text-center py-4">
                        Ask me anything about this question!
                      </p>
                    ) : (
                      chatMessages.map((msg, index) => (
                        <div
                          key={index}
                          className={`p-3 rounded-lg ${
                            msg.role === 'user'
                              ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 ml-8'
                              : 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white mr-8'
                          }`}
                        >
                          <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      ))
                    )}
                    {isLoadingResponse && (
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-lg mr-8">
                        <div className="flex space-x-2">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Chat Input */}
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      placeholder="Type your question here..."
                      className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-600"
                      disabled={isLoadingResponse}
                    />
                    <button
                      onClick={handleSendMessage}
                      disabled={!userMessage.trim() || isLoadingResponse}
                      className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700 mt-6">
              <button
                onClick={handlePrevious}
                disabled={currentQuestionIndex === 0}
                className="flex items-center space-x-2 px-6 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {currentQuestionIndex + 1} / {questions.length}
              </span>
              <button
                onClick={handleNext}
                disabled={currentQuestionIndex === questions.length - 1}
                className="flex items-center space-x-2 px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewScreen;
