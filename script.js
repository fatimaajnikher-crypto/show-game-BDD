const questions = [
    {
        question: "Quelle est la clé primaire ?",
        choices: ["A. Un champ unique", "B. Un champ répétitif", "C. Une table"],
        answer: 0
    },
    {
        question: "Quel type de relation a besoin d'une table intermédiaire ?",
        choices: ["A. One-to-One", "B. One-to-Many", "C. Many-to-Many"],
        answer: 2
    },
    {
        question: "Que fait la requête SELECT * FROM student ?",
        choices: ["A. Ajoute un étudiant", "B. Affiche tous les étudiants", "C. Supprime le tableau"],
        answer: 1
    },
    {
        question: "Quel est le rôle d'une Foreign Key ?",
        choices: ["A. Identifier un champ", "B. Lier deux tables", "C. Créer une table"],
        answer: 1
    },
    {
        question: "Que signifie SQL ?",
        choices: ["A. Structured Query Language", "B. Simple Question List", "C. Standard Quick Logic"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

function showQuestion() {
    document.getElementById("score").innerHTML = "";
    if(currentQuestion < questions.length){
        document.getElementById("question").textContent = questions[currentQuestion].question;
        const choicesDiv = document.getElementById("choices");
        choicesDiv.innerHTML = "";
        questions[currentQuestion].choices.forEach((choice, index) => {
            const btn = document.createElement("button");
            btn.textContent = choice;
            btn.onclick = () => checkAnswer(index);
            choicesDiv.appendChild(btn);
        });
    } else {
        document.getElementById("question").textContent = "🎉 Jeu terminé!";
        document.getElementById("choices").innerHTML = "";
        document.getElementById("score").textContent = "Votre score : " + score + "/" + questions.length;
        document.getElementById("nextBtn").style.display = "none";
    }
}

function checkAnswer(index) {
    if(index === questions[currentQuestion].answer) {
        alert("Correct!");
        score++;
    } else {
        alert("Faux!");
    }
}

function nextQuestion() {
    currentQuestion++;
    showQuestion();
}

window.onload = showQuestion;
