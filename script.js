const questions = [

{
question:"What does HTML stand for?",
answers:[
{text:"Hyper Text Markup Language",correct:true},
{text:"High Text Machine Language",correct:false},
{text:"Hyper Transfer Markup Language",correct:false},
{text:"Home Tool Markup Language",correct:false}
]
},

{
question:"Which language is used for styling webpages?",
answers:[
{text:"Java",correct:false},
{text:"CSS",correct:true},
{text:"Python",correct:false},
{text:"C++",correct:false}
]
},

{
question:"Which language makes webpages interactive?",
answers:[
{text:"HTML",correct:false},
{text:"JavaScript",correct:true},
{text:"CSS",correct:false},
{text:"SQL",correct:false}
]
},

{
question:"Which company developed Java?",
answers:[
{text:"Google",correct:false},
{text:"Oracle",correct:true},
{text:"Microsoft",correct:false},
{text:"IBM",correct:false}
]
},

{
question:"React is a _____?",
answers:[
{text:"Programming Language",correct:false},
{text:"Database",correct:false},
{text:"JavaScript Library",correct:true},
{text:"Framework",correct:false}
]
}

];

const question=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextBtn=document.getElementById("next-btn");
const questionNumber=document.getElementById("question-number");

let currentQuestion=0;
let score=0;

function startQuiz(){

currentQuestion=0;
score=0;
nextBtn.innerHTML="Next";

showQuestion();

}

function showQuestion(){

resetState();

questionNumber.innerHTML=`Question ${currentQuestion+1} of ${questions.length}`;

let q=questions[currentQuestion];

question.innerHTML=q.question;

q.answers.forEach(answer=>{

const button=document.createElement("button");

button.innerHTML=answer.text;

button.classList.add("btn");

answerButtons.appendChild(button);

if(answer.correct){

button.dataset.correct=answer.correct;

}

button.addEventListener("click",selectAnswer);

});

}

function resetState(){

nextBtn.style.display="none";

while(answerButtons.firstChild){

answerButtons.removeChild(answerButtons.firstChild);

}

}

function selectAnswer(e){

const selected=e.target;

const correct=selected.dataset.correct==="true";

if(correct){

selected.classList.add("correct");
score++;

}else{

selected.classList.add("wrong");

}

Array.from(answerButtons.children).forEach(button=>{

if(button.dataset.correct==="true"){

button.classList.add("correct");

}

button.disabled=true;

});

nextBtn.style.display="block";

}

function showScore(){

resetState();

question.innerHTML=`🎉 Quiz Finished!<br><br>Your Score : ${score}/${questions.length}`;

questionNumber.innerHTML="";

nextBtn.innerHTML="Restart Quiz";

nextBtn.style.display="block";

}

nextBtn.addEventListener("click",()=>{

currentQuestion++;

if(currentQuestion<questions.length){

showQuestion();

}else{

if(nextBtn.innerHTML==="Restart Quiz"){

startQuiz();

}else{

showScore();

}

}

if(currentQuestion===questions.length){

showScore();

}

});

startQuiz();