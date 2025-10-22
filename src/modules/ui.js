// =================================
// UI-HANTERING (Presentation)
// =================================
// TODO: Fyll i funktionerna nedan
// =================================

// Hämta alla DOM-element
const startView = document.getElementById("start-view");
const quizView = document.getElementById("quiz-view");
const resultView = document.getElementById("result-view");

const questionNumber = document.getElementById("question-number");
const scoreDisplay = document.getElementById("score-display");
const progressBar = document.getElementById("progress-bar");
const timerEl = document.getElementById("timer");
let timerInterval = null;
let timeLeft = 10;

const categoryEl = document.getElementById("category");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

const finalScore = document.getElementById("final-score");
const percentage = document.getElementById("percentage");
const feedbackMessage = document.getElementById("feedback-message");
let currentCorrectAnswer = null;

// Hjälpfunktion för att visa/dölja vyer
export function showView(viewName) {
  startView.classList.remove("active");
  quizView.classList.remove("active");
  resultView.classList.remove("active");

  if (viewName === "start") {
    startView.classList.add("active");
  } else if (viewName === "quiz") {
    quizView.classList.add("active");
  } else if (viewName === "result") {
    resultView.classList.add("active");
  }
}


export function startTimer() {
  timeLeft = 10;
  timerEl.textContent = `Timer: ${timeLeft}s`;

 
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  // Kör varje sekund
  timerInterval = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `Timer: ${timeLeft}s`;

    
    if (timeLeft <= 0) {
      stopTimer();
      // Tryck på nästa knappen automatiskt
      nextBtn.click();
    }
  }, 1000);
}


export function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  timerEl.classList.add("text-orange-600");
}

// TODO 1: IMPLEMENTERA renderQuestion()
// Visa en fråga och dess svarsalternativ
// Parameter: questionData (objekt från quiz.js med question, currentIndex, totalQuestions)
export function renderQuestion(questionData) {
  // TIPS: Uppdatera questionText.textContent
  // TIPS: Uppdatera questionNumber och category
  // TIPS: Rensa optionsContainer.innerHTML = ''
  // TIPS: Loopa genom questionData.question.options och skapa knappar
  // TIPS: Sätt button.dataset.index för varje knapp
  // TIPS: Dölj feedback

  // KOD HÄR

//används destructuring ( destructuring en funktion som låter dig plocka ut värden från arrayer)  för att plocka ut tre värden från questionData 
  const { question, currentIndex, totalQuestions } = questionData;

  
  questionText.textContent = question.question;

  
  //frågenummret 
  questionNumber.textContent = `Fråga ${currentIndex + 1} av ${totalQuestions}`;


  categoryEl.textContent = question.category;

//Räknar ut hur långt användaren har kommit
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  progressBar.style.width = progress + "%";


  currentCorrectAnswer = question.correctAnswer;


  optionsContainer.innerHTML = "";

//Loopen går igenom alla svarsalternativ och skapar en ny knapp för varje
  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.dataset.index = index;
    button.className =
      "bg-gray-100 border-2 border-gray-300 text-gray-800 px-4 py-3 rounded-lg  transition text-left";

    optionsContainer.appendChild(button);
  });

  feedbackEl.classList.add("hidden");
  nextBtn.classList.add("hidden");
}

// TODO 2: IMPLEMENTERA showFeedback()
// Visa feedback på svarsknappen (grön eller röd)
// Parametrar: button (knappen som klickades), isCorrect (true/false)
export function showFeedback(button, isCorrect) {
  // TIPS: Ändra button-klasserna beroende på om svaret är rätt eller fel
  // TIPS: Visa feedbackEl och lägg till text
  // TIPS: Använd Tailwind-klasser för färger (t.ex. bg-green-100, border-green-500)

  // KOD HÄRexport function showFeedback(button, isCorrect) {
  // Gör vald knapp grön eller röd beroende på om svaret är rätt

  //Hämtar alla svarsknappar
  const allButtons = optionsContainer.querySelectorAll("button");

  if (isCorrect) {
    button.classList.add(
      "bg-green-200",
      "border",
      "border-green-500",
      "text-green-800"
    );
    feedbackEl.textContent = "✅ Rätt!";
    feedbackEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  } else {
   
    button.classList.add(
      "bg-red-200",
      "border",
      "border-red-500",
      "text-red-800"
    );

    // Hitta och markera rätt svar som grönt
    allButtons.forEach((btn) => {
      if (parseInt(btn.dataset.index) === currentCorrectAnswer) {
        btn.classList.add(
          "bg-green-200",
          "border",
          "border-green-500",
          "text-green-800"
        );
      }
    });

    feedbackEl.textContent =
      "❌ Fel! Rätt svar är markerat med grönt! Kolla igenom svaret och analysera det!";
    feedbackEl.classList.remove("hidden");
    nextBtn.classList.remove("hidden");
  }
}

// TODO 3: IMPLEMENTERA showResult()
// Visa resultatskärmen med poäng och procent
// Parameter: finalScoreData (objekt med score, total, percentage), message (feedbacktext)
export function showResult(finalScoreData, message) {
  // TIPS: Uppdatera finalScore.textContent med "X/Y"
  // TIPS: Uppdatera percentage.textContent med "Z%"
  // TIPS: Uppdatera feedbackMessage.textContent
  // TIPS: Anropa showView('result')

  // KOD HÄR
  
  finalScore.textContent = `${finalScoreData.score}/${finalScoreData.total}`;
  percentage.textContent = `${finalScoreData.percentage}%`;
  feedbackMessage.textContent = message;

  showView("result");
}

// TODO 4: IMPLEMENTERA updateScore()
// Uppdatera poängvisningen under quiz
// Parameter: score (nuvarande poäng)
export function updateScore(score) {
  // TIPS: Uppdatera scoreDisplay.textContent

  // KOD HÄR
  scoreDisplay.textContent = `Poäng: ${score}`;
}
