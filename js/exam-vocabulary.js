// Vocabulary Exam JavaScript

// Questions data with correct answers
const examQuestions = [
    {
        question: "ما هو معنى كلمة \"كتاب\" باللغة الإنجليزية؟",
        options: ["Pen", "Book", "Notebook", "Paper"],
        correctAnswer: 1 // Index of correct answer (Book)
    },
    {
        question: "ما هو معنى كلمة \"قلم\" باللغة الإنجليزية؟",
        options: ["Book", "Pen", "Paper", "Desk"],
        correctAnswer: 1 // Index of correct answer (Pen)
    },
    {
        question: "ما هو معنى كلمة \"مدرسة\" باللغة الإنجليزية؟",
        options: ["Hospital", "House", "School", "University"],
        correctAnswer: 2 // Index of correct answer (School)
    },
    {
        question: "ما هو معنى كلمة \"بيت\" باللغة الإنجليزية؟",
        options: ["House", "Building", "Apartment", "Room"],
        correctAnswer: 0 // Index of correct answer (House)
    },
    {
        question: "ما هو معنى كلمة \"ماء\" باللغة الإنجليزية؟",
        options: ["Fire", "Air", "Earth", "Water"],
        correctAnswer: 3 // Index of correct answer (Water)
    },
    {
        question: "ما هو معنى كلمة \"طعام\" باللغة الإنجليزية؟",
        options: ["Food", "Drink", "Meal", "Snack"],
        correctAnswer: 0 // Index of correct answer (Food)
    },
    {
        question: "ما هو معنى كلمة \"سيارة\" باللغة الإنجليزية؟",
        options: ["Bicycle", "Bus", "Train", "Car"],
        correctAnswer: 3 // Index of correct answer (Car)
    },
    {
        question: "ما هو معنى كلمة \"شمس\" باللغة الإنجليزية؟",
        options: ["Moon", "Star", "Sun", "Planet"],
        correctAnswer: 2 // Index of correct answer (Sun)
    },
    {
        question: "ما هو معنى كلمة \"قمر\" باللغة الإنجليزية؟",
        options: ["Sun", "Moon", "Star", "Sky"],
        correctAnswer: 1 // Index of correct answer (Moon)
    },
    {
        question: "ما هو معنى كلمة \"يد\" باللغة الإنجليزية؟",
        options: ["Foot", "Leg", "Arm", "Hand"],
        correctAnswer: 3 // Index of correct answer (Hand)
    },
    {
        question: "ما هو معنى كلمة \"رأس\" باللغة الإنجليزية؟",
        options: ["Head", "Neck", "Face", "Hair"],
        correctAnswer: 0 // Index of correct answer (Head)
    },
    {
        question: "ما هو معنى كلمة \"عين\" باللغة الإنجليزية؟",
        options: ["Nose", "Mouth", "Eye", "Ear"],
        correctAnswer: 2 // Index of correct answer (Eye)
    },
    {
        question: "ما هو معنى كلمة \"فم\" باللغة الإنجليزية؟",
        options: ["Eye", "Nose", "Ear", "Mouth"],
        correctAnswer: 3 // Index of correct answer (Mouth)
    },
    {
        question: "ما هو معنى كلمة \"أنف\" باللغة الإنجليزية؟",
        options: ["Nose", "Mouth", "Eye", "Ear"],
        correctAnswer: 0 // Index of correct answer (Nose)
    },
    {
        question: "ما هو معنى كلمة \"أذن\" باللغة الإنجليزية؟",
        options: ["Eye", "Nose", "Ear", "Mouth"],
        correctAnswer: 2 // Index of correct answer (Ear)
    },
    {
        question: "ما هو معنى كلمة \"رجل\" باللغة الإنجليزية؟",
        options: ["Hand", "Arm", "Foot", "Leg"],
        correctAnswer: 3 // Index of correct answer (Leg)
    },
    {
        question: "ما هو معنى كلمة \"قدم\" باللغة الإنجليزية؟",
        options: ["Foot", "Leg", "Hand", "Arm"],
        correctAnswer: 0 // Index of correct answer (Foot)
    },
    {
        question: "ما هو معنى كلمة \"أب\" باللغة الإنجليزية؟",
        options: ["Mother", "Brother", "Father", "Sister"],
        correctAnswer: 2 // Index of correct answer (Father)
    },
    {
        question: "ما هو معنى كلمة \"أم\" باللغة الإنجليزية؟",
        options: ["Mother", "Sister", "Daughter", "Wife"],
        correctAnswer: 0 // Index of correct answer (Mother)
    },
    {
        question: "ما هو معنى كلمة \"أخ\" باللغة الإنجليزية؟",
        options: ["Father", "Brother", "Son", "Uncle"],
        correctAnswer: 1 // Index of correct answer (Brother)
    }
];

// Variables to track exam state
let currentQuestionIndex = 0;
let userAnswers = new Array(examQuestions.length).fill(null);
let timerInterval;
let timeLeft = 15 * 60; // 15 minutes in seconds

// DOM elements
const questionContainer = document.getElementById('question-container');
const questionCounter = document.getElementById('question-counter');
const examTimer = document.getElementById('exam-timer');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-exam');
const examResult = document.getElementById('exam-result');

// Initialize the exam
function initExam() {
    // Display first question
    displayQuestion(currentQuestionIndex);
    
    // Start the timer
    startTimer();
    
    // Add event listeners
    prevButton.addEventListener('click', showPreviousQuestion);
    nextButton.addEventListener('click', showNextQuestion);
    submitButton.addEventListener('click', submitExam);
}

// Display a question by index
function displayQuestion(index) {
    const question = examQuestions[index];
    
    // Update question text
    const questionElement = questionContainer.querySelector('.exam-question');
    questionElement.textContent = question.question;
    
    // Update options
    const optionsContainer = questionContainer.querySelector('.exam-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'exam-option';
        if (userAnswers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(optionIndex));
        optionsContainer.appendChild(optionElement);
    });
    
    // Update question counter
    questionCounter.textContent = `${index + 1} / ${examQuestions.length}`;
    
    // Update navigation buttons
    prevButton.disabled = index === 0;
    nextButton.disabled = index === examQuestions.length - 1;
}

// Handle option selection
function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Update UI to show selected option
    const options = questionContainer.querySelectorAll('.exam-option');
    options.forEach((option, index) => {
        if (index === optionIndex) {
            option.classList.add('selected');
        } else {
            option.classList.remove('selected');
        }
    });
}

// Show previous question
function showPreviousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion(currentQuestionIndex);
    }
}

// Show next question
function showNextQuestion() {
    if (currentQuestionIndex < examQuestions.length - 1) {
        currentQuestionIndex++;
        displayQuestion(currentQuestionIndex);
    }
}

// Start the timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        
        // Update timer display
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        examTimer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        
        // Check if time is up
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            submitExam();
        }
    }, 1000);
}

// Submit the exam
function submitExam() {
    // Stop the timer
    clearInterval(timerInterval);
    
    // Calculate score
    let correctCount = 0;
    let wrongCount = 0;
    
    userAnswers.forEach((answer, index) => {
        if (answer === examQuestions[index].correctAnswer) {
            correctCount++;
        } else if (answer !== null) {
            wrongCount++;
        }
    });
    
    const unansweredCount = examQuestions.length - correctCount - wrongCount;
    const totalScore = correctCount; // Each correct answer is worth 1 point
    const scorePercentage = Math.round((correctCount / examQuestions.length) * 100);
    
    // Update result elements
    document.getElementById('score-value').textContent = totalScore;
    document.getElementById('correct-answers').textContent = correctCount;
    document.getElementById('wrong-answers').textContent = wrongCount;
    
    // Set result message based on score
    const resultMessage = document.getElementById('result-message');
    if (scorePercentage >= 80) {
        resultMessage.textContent = 'ممتاز! لقد أحرزت نتيجة رائعة.';
    } else if (scorePercentage >= 60) {
        resultMessage.textContent = 'جيد جدًا! استمر في التعلم.';
    } else if (scorePercentage >= 40) {
        resultMessage.textContent = 'جيد. يمكنك تحسين مستواك بمزيد من الممارسة.';
    } else {
        resultMessage.textContent = 'تحتاج إلى مزيد من الدراسة والممارسة.';
    }
    
    // Show result container and hide exam container
    document.querySelector('.exam-container').style.display = 'none';
    examResult.style.display = 'block';
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initExam);