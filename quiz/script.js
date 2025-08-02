const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: [
      {text: "Python", correct: false},
      {text: "Java", correct: false},
      {text: "JavaScript", correct: true},
      {text: "C#", correct: false},
    ],
  },
  {
    question: "What does CSS stand for?",
    answers: [
      {text: "Computer Style Sheets", correct: false},
      {text: "Cascading Style Sheets", correct: true},
      {text: "Creative Style Sheets", correct: false},
      {text: "Colorful Style Sheets", correct: false},
    ],
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      {text: "<a>", correct: true},
      {text: "<link>", correct: false},
      {text: "<href>", correct: false},
      {text: "<hyper>", correct: false},
    ],
  },
  {
    question: "Which company developed JavaScript?",
    answers: [
      {text: "Microsoft", correct: false},
      {text: "Netscape", correct: true},
      {text: "Google", correct: false},
      {text: "Apple", correct: false},
    ],
  },
  {
    question: "Which of the following is NOT a programming language?",
    answers: [
      {text: "Python", correct: false},
      {text: "HTML", correct: true},
      {text: "Java", correct: false},
      {text: "C++", correct: false},
    ],
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: [
      {text: "//", correct: true},
      {text: "##", correct: false},
      {text: "<!-- -->", correct: false},
      {text: "**", correct: false},
    ],
  },
  {
    question: "What does API stand for?",
    answers: [
      {text: "Application Programming Interface", correct: true},
      {text: "Advanced Programming Internet", correct: false},
      {text: "Application Performance Integration", correct: false},
      {text: "Advanced Program Interface", correct: false},
    ],
  },
  {
    question: "Which method is used to print in the browser console?",
    answers: [
      {text: "console.print()", correct: false},
      {text: "console.log()", correct: true},
      {text: "print.console()", correct: false},
      {text: "log.console()", correct: false},
    ],
  },
  {
    question: "Which protocol is used to transfer web pages?",
    answers: [
      {text: "FTP", correct: false},
      {text: "HTTP", correct: true},
      {text: "SMTP", correct: false},
      {text: "SNMP", correct: false},
    ],
  },
  {
    question: "Which one is a JavaScript framework?",
    answers: [
      {text: "Django", correct: false},
      {text: "Laravel", correct: false},
      {text: "React", correct: true},
      {text: "Flask", correct: false},
    ],
  },
  {
    question: "Which of the following is used for styling web pages?",
    answers: [
      {text: "HTML", correct: false},
      {text: "CSS", correct: true},
      {text: "Python", correct: false},
      {text: "SQL", correct: false},
    ],
  },
];

const questionEl = document.getElementById("question");
const answerBtns = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const feedbackEl = document.getElementById("feedback");
const scoreBox = document.getElementById("score-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {
  resetState();
  let current = questions[currentQuestionIndex];
  questionEl.innerText = current.question;

  current.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () =>
      selectAnswer(button, answer.correct)
    );
    answerBtns.appendChild(button);
  });
}

function resetState() {
  nextBtn.style.display = "none";
  feedbackEl.innerText = "";
  answerBtns.innerHTML = "";
}

function selectAnswer(button, isCorrect) {
  const buttons = answerBtns.querySelectorAll("button");
  buttons.forEach((btn) => (btn.disabled = true));

  if (isCorrect) {
    button.classList.add("correct");
    feedbackEl.innerText = "✅ Correct!";
    score++;
  } else {
    button.classList.add("wrong");
    feedbackEl.innerText = "❌ Wrong!";
  }

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  quizBox.classList.add("hide");
  scoreBox.classList.remove("hide");
  scoreText.innerText = `You scored ${score} out of ${questions.length}`;
}

showQuestion();

// const questions = [
//   {
//     question: "What is the capital of India?",
//     answers: [
//       {text: "Delhi", correct: true},
//       {text: "Mumbai", correct: false},
//       {text: "Kolkata", correct: false},

//       {text: "Chennai", correct: false},
//     ],
//   },
//   {
//     question: "Which language runs in a web browser?",
//     answers: [
//       {text: "Python", correct: false},
//       {text: "Java", correct: false},
//       {text: "JavaScript", correct: true},
//       {text: "C#", correct: false},
//     ],
//   },
//   {
//     question: "What does CSS stand for?",
//     answers: [
//       {text: "Computer Style Sheets", correct: false},
//       {text: "Cascading Style Sheets", correct: true},
//       {text: "Creative Style Sheets", correct: false},
//       {text: "Colorful Style Sheets", correct: false},
//     ],
//   },

//   {
//     question: "Which keyword is used to define a function in JavaScript?",
//     answers: [
//       {
//         text: "func",
//         correct: false,
//       },
//       {
//         text: "function",
//         correct: true,
//       },
//       {
//         text: "def",
//         correct: false,
//       },
//       {
//         text: "define",
//         correct: false,
//       },
//     ],
//   },

//   {
//     question: "What is the result of 3 + 2 + '7' in JavaScript?",
//     answers: [
//       {
//         text: "12",
//         correct: false,
//       },
//       {
//         text: "57",
//         correct: true,
//       },
//       {
//         text: "327",
//         correct: false,
//       },
//       {
//         text: "NaN",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which of the following is a JavaScript framework?",
//     answers: [
//       {
//         text: "Django",
//         correct: false,
//       },
//       {
//         text: "Flask",
//         correct: false,
//       },
//       {
//         text: "React",
//         correct: true,
//       },
//       {
//         text: "Laravel",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which protocol is used to load web pages?",
//     answers: [
//       {
//         text: "FTP",
//         correct: false,
//       },
//       {
//         text: "SMTP",
//         correct: false,
//       },
//       {
//         text: "HTTP",
//         correct: true,
//       },
//       {
//         text: "SNMP",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "What is the extension of JavaScript files?",
//     answers: [
//       {
//         text: ".js",
//         correct: true,
//       },
//       {
//         text: ".java",
//         correct: false,
//       },
//       {
//         text: ".html",
//         correct: false,
//       },
//       {
//         text: ".css",
//         correct: false,
//       },
//     ],
//   },

//   {
//     question: "What does JSON stand for?",
//     answers: [
//       {
//         text: "JavaScript Object Notation",
//         correct: true,
//       },
//       {
//         text: "Java Source Object Notation",
//         correct: false,
//       },
//       {
//         text: "JavaScript Online Notation",
//         correct: false,
//       },
//       {
//         text: "Java System Object Network",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "How do you comment in JavaScript?",
//     answers: [
//       {
//         text: "// comment",
//         correct: true,
//       },
//       {
//         text: "/* comment */",
//         correct: false,
//       },
//       {
//         text: "<!-- comment -->",
//         correct: false,
//       },
//       {
//         text: "# comment",
//         correct: false,
//       },
//     ],
//   },

//   {
//     question: "Which tag is used to link JavaScript to HTML?",
//     answers: [
//       {
//         text: "<script>",
//         correct: true,
//       },
//       {
//         text: "<link>",
//         correct: false,
//       },
//       {
//         text: "<style>",
//         correct: false,
//       },
//       {
//         text: "<meta>",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which operator is used to assign a value in JavaScript?",
//     answers: [
//       {
//         text: "=",
//         correct: true,
//       },
//       {
//         text: "==",
//         correct: false,
//       },
//       {
//         text: "===",
//         correct: false,
//       },
//       {
//         text: "=>",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which function is used to parse a string to int in JavaScript?",
//     answers: [
//       {
//         text: "parseInt()",
//         correct: true,
//       },
//       {
//         text: "int()",
//         correct: false,
//       },
//       {
//         text: "parse()",
//         correct: false,
//       },
//       {
//         text: "stringToInt()",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which built-in method returns the length of a string?",
//     answers: [
//       {
//         text: "length()",
//         correct: false,
//       },
//       {
//         text: "getSize()",
//         correct: false,
//       },
//       {
//         text: "len",
//         correct: false,
//       },
//       {
//         text: "length",
//         correct: true,
//       },
//     ],
//   },
//   {
//     question: "Which symbol is used for comments in HTML?",
//     answers: [
//       {
//         text: "<!-- -->",
//         correct: true,
//       },
//       {
//         text: "//",
//         correct: false,
//       },
//       {
//         text: "#",
//         correct: false,
//       },
//       {
//         text: "",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which method adds an item to the end of an array?",
//     answers: [
//       {
//         text: "push()",
//         correct: true,
//       },
//       {
//         text: "pop()",
//         correct: false,
//       },
//       {
//         text: "shift()",
//         correct: false,
//       },
//       {
//         text: "unshift()",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which method removes the last item from an array?",
//     answers: [
//       {
//         text: "pop()",
//         correct: true,
//       },
//       {
//         text: "push()",
//         correct: false,
//       },
//       {
//         text: "shift()",
//         correct: false,
//       },
//       {
//         text: "slice()",
//         correct: false,
//       },
//     ],
//   },
//   {
//     question: "Which keyword declares a variable in JavaScript?",
//     answers: [
//       {
//         text: "let",
//         correct: true,
//       },
//       {
//         text: "int",
//         correct: false,
//       },
//       {
//         text: "define",
//         correct: false,
//       },

//       {
//         text: "varr",
//         correct: false,
//       },
//     ],
//   },
// ];

// const questionEl = document.getElementById("question");
// const answerBtns = document.getElementById("answer-buttons");
// const nextBtn = document.getElementById("next-btn");
// const feedbackEl = document.getElementById("feedback");
// const scoreBox = document.getElementById("score-box");
// const quizBox = document.getElementById("quiz-box");
// const scoreText = document.getElementById("score");

// let currentQuestionIndex = 0;
// let score = 0;

// function showQuestion() {
//   resetState();
//   let current = questions[currentQuestionIndex];
//   questionEl.innerText = current.question;

//   current.answers.forEach((answer) => {
//     const button = document.createElement("button");
//     button.innerText = answer.text;
//     button.classList.add("btn");
//     button.addEventListener("click", () =>
//       selectAnswer(button, answer.correct)
//     );
//     answerBtns.appendChild(button);
//   });
// }

// function resetState() {
//   nextBtn.style.display = "none";
//   feedbackEl.innerText = "";
//   answerBtns.innerHTML = "";
// }

// function selectAnswer(button, isCorrect) {
//   const buttons = answerBtns.querySelectorAll("button");
//   buttons.forEach((btn) => (btn.disabled = true));

//   if (isCorrect) {
//     button.classList.add("correct");
//     feedbackEl.innerText = "✅ Correct!";
//     score++;
//   } else {
//     button.classList.add("wrong");
//     feedbackEl.innerText = "❌ Wrong!";
//   }

//   nextBtn.style.display = "block";
// }

// nextBtn.addEventListener("click", () => {
//   currentQuestionIndex++;
//   if (currentQuestionIndex < questions.length) {
//     showQuestion();
//   } else {
//     showScore();
//   }
// });

// function showScore() {
//   quizBox.classList.add("hide");
//   scoreBox.classList.remove("hide");
//   scoreText.innerText = `You scored ${score} out of ${questions.length}`;
// }
// showQuestion();
