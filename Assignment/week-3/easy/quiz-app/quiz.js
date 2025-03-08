import { quizData } from './data.js';

const questionText = document.getElementById("question-text");
const questionContainer = document.getElementsByClassName("question-container");
const currentQuestionText = document.getElementById("current-question");
const totalQuesitonsText = document.getElementById("total-questions");
const optionContainer = document.querySelector(".options-container");
const quizContainer = document.querySelector(".quiz-container");
const resultContainer = document.querySelector(".result-container");
const progrssBar = document.getElementById("progress-bar");


let currentQuestionIndex = 0;

let selectedAnswer = null;

let score = 0;

totalQuesitonsText.textContent = quizData.length;

loadquestion();

function loadquestion(){
    optionContainer.innerHTML = " ";

    const currentQuestion = quizData[currentQuestionIndex];

    questionText.textContent = currentQuestion.question;
    currentQuestionText.textContent = currentQuestionIndex + 1;

    const options = ["a", "b", "c", "d"];

    options.forEach( option => {
        const label = document.createElement("label");
        label.classList.add("option");
        
        const input = document.createElement("input");
        input.type = "radio";
        input.name = "quiz";
        input.value = option;

        const optiontext = document.createTextNode(currentQuestion[option])

        label.appendChild(input);
        label.appendChild(optiontext);
        input.addEventListener("click", () => {
            selectedAnswer = option;
        })
        optionContainer.appendChild(label);
    })
}

//next btn

const nextbutton = document.createElement("button");
nextbutton.textContent="Next";
nextbutton.classList.add("next-btn");
quizContainer.appendChild(nextbutton)
nextbutton.addEventListener("click", handleNextQuestion);

function handleNextQuestion(){
    if(!selectedAnswer){
        alert("please select an answer!")
        return;
    }

    // checking
    let correctAnswer = quizData[currentQuestionIndex].correct;
    if(selectedAnswer === correctAnswer){
        score++;
    }

    function updateProgrssBar(){
        const progress = ((currentQuestionIndex + 1) / quizData.length) * 100;
        progrssBar.style.width = progress+"%";
    }
    updateProgrssBar();
    currentQuestionIndex++;

    if( currentQuestionIndex < quizData.length){
        loadquestion();

        selectedAnswer =null;
    } else {
        showResult();
    }
}

function showResult(){

    quizContainer.style.display = "none";
    resultContainer.style.display= "block";

    resultContainer.innerHTML =
    `<h2>Quiz Completed</h2>
    <p>Your score is <strong>${score}</strong> 
    out of <storng>${quizData.length}</strong></p>`;
    
    const restartButton = document.createElement("button");
    restartButton.textContent = "Restart";
    restartButton.classList.add("restart-btn");

    restartButton.addEventListener("click", ()=> {
        resultContainer.style.display= "none";
        currentQuestionIndex = 0;
        score = 0;
        selectedAnswer = null;
        quizContainer.style.display = "block";
        loadquestion();
        progrssBar.style.width = "0%";


    })
    resultContainer.appendChild(restartButton);
}