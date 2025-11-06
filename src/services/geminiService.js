import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

let genAI;
let model;

export const initializeGemini = () => {
  if (!API_KEY) {
    throw new Error('VITE_GEMINI_API_KEY is not set in environment variables');
  }
  genAI = new GoogleGenerativeAI(API_KEY);
  model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
};

// Retry mechanism for API calls
const retryWithBackoff = async (fn, maxRetries = 3) => {
  let lastError;
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        const delay = Math.pow(2, i) * 1000; // Exponential backoff
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
};

// Generate questions for the exam
export const generateQuestions = async (difficulty = 'Medium') => {
  if (!model) {
    initializeGemini();
  }

  const prompt = `Generate exactly 90 multiple choice questions for JEE/IIT entrance exam preparation.

Requirements:
- 30 Physics questions
- 30 Chemistry questions
- 30 Mathematics questions
- Difficulty level: ${difficulty}
- Each question should have 4 options (A, B, C, D)
- Include the correct answer
- Include a detailed explanation for the correct answer

Format your response as a JSON array with this exact structure:
[
  {
    "id": 1,
    "subject": "Physics",
    "question": "Question text here",
    "options": {
      "A": "Option A text",
      "B": "Option B text",
      "C": "Option C text",
      "D": "Option D text"
    },
    "correctAnswer": "A",
    "explanation": "Detailed explanation here",
    "difficulty": "${difficulty}"
  }
]

Make sure the questions are challenging, realistic, and cover various topics within each subject. Return ONLY the JSON array, no additional text.`;

  return retryWithBackoff(async () => {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Extract JSON from response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Failed to parse questions from response');
    }

    const questions = JSON.parse(jsonMatch[0]);

    // Validate we have 90 questions
    if (questions.length !== 90) {
      throw new Error(`Expected 90 questions, got ${questions.length}`);
    }

    return questions;
  });
};

// Generate performance report
export const generatePerformanceReport = async (answers, questions) => {
  if (!model) {
    initializeGemini();
  }

  // Calculate performance metrics
  const totalQuestions = questions.length;
  const attemptedQuestions = answers.filter(a => a !== null).length;
  const correctAnswers = answers.filter((answer, index) =>
    answer && answer === questions[index].correctAnswer
  ).length;

  const subjectPerformance = {};
  questions.forEach((q, index) => {
    if (!subjectPerformance[q.subject]) {
      subjectPerformance[q.subject] = {
        total: 0,
        attempted: 0,
        correct: 0,
        incorrect: [],
        difficultiesOfIncorrect: []
      };
    }
    subjectPerformance[q.subject].total++;
    if (answers[index]) {
      subjectPerformance[q.subject].attempted++;
      if (answers[index] === q.correctAnswer) {
        subjectPerformance[q.subject].correct++;
      } else {
        subjectPerformance[q.subject].incorrect.push(q.question);
        subjectPerformance[q.subject].difficultiesOfIncorrect.push(q.difficulty);
      }
    }
  });

  const prompt = `As an expert JEE/IIT exam tutor, analyze this student's performance and provide a comprehensive report.

Performance Data:
- Total Questions: ${totalQuestions}
- Attempted: ${attemptedQuestions}
- Correct: ${correctAnswers}
- Accuracy: ${((correctAnswers / attemptedQuestions) * 100).toFixed(1)}%

Subject-wise Performance:
${Object.entries(subjectPerformance).map(([subject, data]) => `
${subject}:
  - Total: ${data.total}
  - Attempted: ${data.attempted}
  - Correct: ${data.correct}
  - Incorrect: ${data.incorrect.length}
  - Accuracy: ${data.attempted > 0 ? ((data.correct / data.attempted) * 100).toFixed(1) : 0}%
  - Difficulty of incorrect answers: ${data.difficultiesOfIncorrect.join(', ')}
`).join('\n')}

Provide a detailed analysis in the following format:

**Overall Performance Summary:**
[Brief 2-3 sentence summary of overall performance]

**Subject-wise Analysis:**

**Physics:**
[Analysis of physics performance, strengths and weaknesses]

**Chemistry:**
[Analysis of chemistry performance, strengths and weaknesses]

**Mathematics:**
[Analysis of mathematics performance, strengths and weaknesses]

**Key Areas for Improvement:**
[List 3-5 specific topics or concepts that need more focus]

**Recommended Study Plan:**
[Provide a structured 2-week study plan with specific topics and time allocation]

Be specific, constructive, and motivating in your feedback.`;

  return retryWithBackoff(async () => {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  });
};

// AI Tutor - answer student questions about a specific exam question
export const askTutor = async (question, studentQuery, conversationHistory = []) => {
  if (!model) {
    initializeGemini();
  }

  const prompt = `You are an expert JEE/IIT exam tutor helping a student understand a question they got wrong or want to learn more about.

Question: ${question.question}

Options:
${Object.entries(question.options).map(([key, value]) => `${key}. ${value}`).join('\n')}

Correct Answer: ${question.correctAnswer}

Explanation: ${question.explanation}

Previous conversation:
${conversationHistory.map(msg => `${msg.role === 'user' ? 'Student' : 'Tutor'}: ${msg.content}`).join('\n')}

Student's question: ${studentQuery}

Provide a clear, educational response that helps the student understand the concept better. Be encouraging and break down complex topics into simpler terms. Use analogies where helpful.`;

  return retryWithBackoff(async () => {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  });
};
