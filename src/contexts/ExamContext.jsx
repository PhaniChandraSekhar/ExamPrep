import { createContext, useContext, useState } from 'react';

const ExamContext = createContext();

export const useExam = () => {
  const context = useContext(ExamContext);
  if (!context) {
    throw new Error('useExam must be used within ExamProvider');
  }
  return context;
};

export const ExamProvider = ({ children }) => {
  const [examState, setExamState] = useState('home'); // home, exam, results, review
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [markedForReview, setMarkedForReview] = useState([]);
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(3 * 60 * 60); // 3 hours in seconds
  const [performanceReport, setPerformanceReport] = useState(null);
  const [difficulty, setDifficulty] = useState('Medium');

  const startExam = (generatedQuestions, selectedDifficulty) => {
    setQuestions(generatedQuestions);
    setAnswers(new Array(generatedQuestions.length).fill(null));
    setMarkedForReview(new Array(generatedQuestions.length).fill(false));
    setBookmarkedQuestions([]);
    setCurrentQuestionIndex(0);
    setTimeRemaining(3 * 60 * 60);
    setExamState('exam');
    setDifficulty(selectedDifficulty);
    setPerformanceReport(null);
  };

  const submitAnswer = (questionIndex, answer) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = answer;
    setAnswers(newAnswers);
  };

  const clearAnswer = (questionIndex) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = null;
    setAnswers(newAnswers);
  };

  const toggleMarkForReview = (questionIndex) => {
    const newMarked = [...markedForReview];
    newMarked[questionIndex] = !newMarked[questionIndex];
    setMarkedForReview(newMarked);
  };

  const toggleBookmark = (questionIndex) => {
    if (bookmarkedQuestions.includes(questionIndex)) {
      setBookmarkedQuestions(bookmarkedQuestions.filter(i => i !== questionIndex));
    } else {
      setBookmarkedQuestions([...bookmarkedQuestions, questionIndex]);
    }
  };

  const submitExam = () => {
    setExamState('results');
  };

  const startReview = () => {
    setCurrentQuestionIndex(0);
    setExamState('review');
  };

  const resetExam = () => {
    setExamState('home');
    setQuestions([]);
    setAnswers([]);
    setMarkedForReview([]);
    setBookmarkedQuestions([]);
    setCurrentQuestionIndex(0);
    setTimeRemaining(3 * 60 * 60);
    setPerformanceReport(null);
  };

  const getQuestionStatus = (index) => {
    const hasAnswer = answers[index] !== null;
    const isMarked = markedForReview[index];

    if (hasAnswer && isMarked) return 'answered-marked';
    if (hasAnswer) return 'answered';
    if (isMarked) return 'marked';
    return 'not-answered';
  };

  const value = {
    examState,
    questions,
    answers,
    markedForReview,
    bookmarkedQuestions,
    currentQuestionIndex,
    timeRemaining,
    performanceReport,
    difficulty,
    setCurrentQuestionIndex,
    setTimeRemaining,
    setPerformanceReport,
    startExam,
    submitAnswer,
    clearAnswer,
    toggleMarkForReview,
    toggleBookmark,
    submitExam,
    startReview,
    resetExam,
    getQuestionStatus,
  };

  return <ExamContext.Provider value={value}>{children}</ExamContext.Provider>;
};
