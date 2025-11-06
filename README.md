# ExamPrep - AI-Powered JEE/IIT Exam Preparation App

ExamPrep is a sophisticated, AI-powered web application designed to help students prepare for the highly competitive JEE and IIT engineering entrance exams in India. It leverages the Google Gemini API to create a dynamic and personalized practice environment that goes beyond static question banks.

![ExamPrep Banner](https://img.shields.io/badge/ExamPrep-AI%20Powered-blue)
![React](https://img.shields.io/badge/React-18.x-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8)
![Gemini API](https://img.shields.io/badge/Gemini-2.5%20Pro-purple)

## 🚀 Features

### 1. AI-Powered Dynamic Question Generation
- Generates **90 unique questions** (30 each for Physics, Chemistry, and Mathematics) using Google Gemini 2.5 Pro
- Questions are freshly generated for each exam attempt
- Three difficulty levels: **Easy**, **Medium**, and **Hard**
- Questions tailored to JEE/IIT exam patterns

### 2. Realistic Exam Simulation Environment
- **3-hour countdown timer** replicating actual exam conditions
- Clean, two-panel layout with question display and navigation palette
- Interactive question palette showing status at a glance:
  - ✅ Answered
  - ⭕ Not Answered
  - 🚩 Marked for Review
  - 🟣 Answered & Marked for Review
- Full navigation control with Previous/Next buttons
- Jump to any question instantly from the palette
- Auto-submit when time runs out

### 3. In-Depth Post-Exam Analysis
- **Instant Results Dashboard** with comprehensive metrics:
  - Overall score and accuracy percentage
  - Number of correct/incorrect answers
  - Subject-wise performance breakdown
- **AI-Generated Performance Report** analyzing:
  - Overall performance summary
  - Subject-by-subject detailed breakdown
  - Key areas for improvement
  - Personalized 2-week study plan with actionable recommendations
- Filter statistics by subject (All, Physics, Chemistry, Mathematics)

### 4. Interactive Review and AI Tutoring
- **Answer Review Mode**:
  - View all questions with correct and incorrect answers highlighted
  - Detailed pre-generated explanations for each question
  - See your submitted answer vs. the correct answer
- **AI Tutor Chat**:
  - Ask follow-up questions about any question
  - Get conversational, guided explanations
  - Clarify doubts about concepts, formulas, and problem-solving approaches
- **Bookmarking System**:
  - Bookmark challenging questions for future reference
  - Quick access to bookmarked questions

### 5. Modern User Experience
- Clean, responsive UI built with **React** and **TailwindCSS**
- **Dark mode support** with toggle switch
- Loading states and progress indicators
- Error handling with automatic retry mechanism for API calls
- Smooth animations and transitions

## 🛠️ Tech Stack

- **Frontend**: React 18.x + Vite
- **Styling**: TailwindCSS 3.x
- **AI/ML**: Google Gemini 2.5 Pro API
- **Icons**: Lucide React
- **State Management**: React Context API

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Google Gemini API key

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ExamPrep
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Google Gemini API key:
   ```
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```

   **Get your API key**: Visit [Google AI Studio](https://makersuite.google.com/app/apikey) to obtain your free Gemini API key.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 🎯 Usage Guide

### Starting a Mock Test

1. **Select Difficulty**: Choose from Easy, Medium, or Hard
2. **Click "Start Mock Test"**: The AI will generate 90 fresh questions (takes 10-30 seconds)
3. **Take the Exam**:
   - Answer questions by clicking on options
   - Use "Mark for Review" to flag questions for later
   - Navigate between questions using Previous/Next buttons or the question palette
   - Watch the timer in the top-right corner
   - Submit anytime or let it auto-submit when time runs out

### Reviewing Results

1. **View Performance Dashboard**:
   - See your overall score and accuracy
   - Filter by subject to analyze specific performance
   - Read the AI-generated performance report with study recommendations

2. **Review Answers**:
   - Click "Review Answers" to enter review mode
   - See correct/incorrect answers highlighted
   - Read detailed explanations for each question
   - Bookmark challenging questions

3. **Use AI Tutor**:
   - Click "Ask AI Tutor" on any question
   - Type your doubt or question
   - Get instant, conversational explanations
   - Ask follow-up questions for deeper understanding

### Taking Another Test

- Click "Take New Test" from the results screen
- Select a different difficulty level if desired
- Get a completely new set of questions

## 🎨 Screenshots

### Home Screen
The landing page where you select difficulty and start your mock test.

### Exam Screen
Full exam simulation with timer, question display, and interactive palette.

### Results Screen
Comprehensive performance analysis with AI-generated insights.

### Review Screen
Answer review with detailed explanations and AI Tutor chat.

## 🔧 Configuration

### API Configuration
The app uses Google Gemini 2.5 Pro by default. You can modify the model in `src/services/geminiService.js`:

```javascript
model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });
```

### Exam Duration
Default exam duration is 3 hours (10,800 seconds). Modify in `src/contexts/ExamContext.jsx`:

```javascript
const [timeRemaining, setTimeRemaining] = useState(3 * 60 * 60); // Change here
```

### Number of Questions
Currently set to 90 questions (30 per subject). Modify the prompt in `src/services/geminiService.js` to change this.

## 🚧 Error Handling

The app implements robust error handling:

- **API Retry Mechanism**: Automatically retries failed API calls with exponential backoff (3 attempts)
- **Validation**: Ensures exactly 90 questions are generated before starting the exam
- **Error Messages**: Clear, user-friendly error messages for API failures
- **Graceful Degradation**: If performance report generation fails, users can retry manually

## 🤝 Contributing

Contributions are welcome! Here are some ideas for enhancements:

- [ ] Add more subjects (Biology, English)
- [ ] Implement user authentication and progress tracking
- [ ] Save exam history and show improvement trends
- [ ] Add timed section-wise tests
- [ ] Implement question difficulty adaptation based on user performance
- [ ] Add practice mode (untimed, with instant feedback)
- [ ] Export results as PDF
- [ ] Add social sharing features

### Development

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Google for the powerful Gemini AI API
- The React and TailwindCSS communities for excellent tools and documentation
- JEE/IIT aspirants whose needs inspired this project

## 📧 Support

If you encounter any issues or have questions:
1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Ensure your API key is correctly set up

## 🌟 Star History

If you find this project helpful, please consider giving it a star! ⭐

---

**Built with ❤️ for JEE/IIT aspirants**

*Disclaimer: This is an educational tool and should be used alongside official study materials and guidance.*
