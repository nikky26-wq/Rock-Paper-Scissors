// let userScore = 0;
// let compScore = 0;

// const choices = document.querySelectorAll(".choice");
// const Choices = document.querySelector(".choices");
// const rock = document.getElementById("rock");
// const paper = document.getElementById("paper");
// const scissor = document.getElementById("scissors");
// const score = document.getElementById("user-score")


// choices.forEach((choice)=> {
//     choice.addEventListener("click",() => {
//         console.log("choices was clicked");
//     });
// });

// // let userScore = document.getElementById("user-score");
// // let compScore = document.getElementById("comp-score");

//----Code----//
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");

const userScorePara = document.getElementById("user-score");
const compScorePara = document.getElementById("comp-score");
const msg = document.getElementById("msg");


// Computer choice
const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randomIndex = Math.floor(Math.random() * 3);
    return options[randomIndex];
};


// Draw game
const drawGame = () => {
    msg.innerText = "Game was draw. Play again!";
};


// Show winner
const showWinner = (userWin, userChoice, compChoice) => {

    if (userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `You win! ${userChoice} beats ${compChoice}`;

    } else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lose! ${compChoice} beats ${userChoice}`;

    }
};


// Play game
const playGame = (userChoice) => {
    console.log("User choice =", userChoice);
    const compChoice = genCompChoice();
    console.log("Computer choice =", compChoice);

    // Check for draw

    if (userChoice === compChoice) {

        drawGame();

    } else {

        let userWin = true;

        if (userChoice === "rock") {

            userWin = compChoice === "scissors";

        } 
        else if (userChoice === "paper") {

            userWin = compChoice === "rock";

        } 
        else {

            userWin = compChoice === "paper";

        }

        showWinner(userWin, userChoice, compChoice);
    }
};


// Click event

choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.id;

        playGame(userChoice);

    });

});


// let userScore = 0;
// let compScore = 0;

// const choices = document.querySelectorAll(".choice");

// const genCompChoice = () =>{
//     const options = ["rock","paper","scissors"];
//     const randIdx = Math.floor(Math.random()*3);
//     return options [randIdx];
// }

// const drawGame = ()=>{
//     console.log("game was draw.");
// }

// const playGame = (userChoice) =>{
//     console.log("user choice = ", userChoice);
//     //Generate computer choice//
//     const compChoice = genCompChoice();
//     console.log("comp choice =", compChoice);

//     if(userChoice === compChoice){
//         drawGame();
//     }else{
//         let userWin = true;
//         if(userChoice === "rock"){
//             userWin = campChoice === "paper"? false: true;
//         }else if(userChoice ==="paper") {
//             //rock,scissors,paper
//             compChoice === "scissors"? false : true;
//         }else{
//             //rock,paper
//             userWin = compChoice ==="rock"? false : true;
//         }
//         showWinner(userWin);
//     }
// };

// choices.forEach((choice) => {
//     choice.addEventListener("click",() => {
//         const userChoice = choice.getAttribute("id");
//         console.log("choice was clicked");
//         playGame(userChoice);
//     });
// });

