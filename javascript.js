function getComputerChoice() {
    let randomNo = Math.floor(Math.random() * 3);

    if (randomNo === 0) {
        return "rock";
    }
    else if (randomNo === 1) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

let playerScore = 0;
let computerScore = 0;

const result = document.querySelector(".result");
const message = document.querySelector(".message");
const rockbtn = document.querySelector('#rock');
const paperbtn = document.querySelector('#paper');
const scissorsbtn = document.querySelector('#scissors');
const playerMove = document.querySelector("#player .move");
const computerMove = document.querySelector("#computer .move");
const playerScoreBoard = document.querySelector("#player .score");
const computerScoreBoard = document.querySelector("#computer .score");

function playRound(playerChoice, computerChoice) {
    if (playerChoice == "paper") {

        if (computerChoice == "scissors") {
            computerScore += 1;
            result.textContent = "You lost!";
            message.textContent = "Scissor beats Paper";
        }
        else if (computerChoice == "rock") {
            playerScore += 1;
            result.textContent = "You won!";
            message.textContent = "Paper beats Rock";
        }
        else {
            result.textContent = "It's a tie";
            message.textContent = "Paper ties with Paper";
        }
    }

    else if (playerChoice == "scissors") {
        if (computerChoice == "rock") {
            computerScore += 1;
            result.textContent = "You lost!";
            message.textContent = "Rock beats Scissors";
        }
        else if (computerChoice == "paper") {
            playerScore += 1;
            result.textContent = "You won!";
            message.textContent = "Scissors beats Paper";
        }
        else {
            result.textContent = "It's a tie";
            message.textContent = "Scissors ties with Scissors";
        }
    }

    else if (playerChoice == "rock") {
        if (computerChoice == "paper") {
            computerScore += 1;
            result.textContent = "You lost!";
            message.textContent = "Paper beats Rock";
        }
        else if (computerChoice == "scissors") {
            playerScore += 1;
            result.textContent = "You won!";
            message.textContent = "Rock beats Scissors";
        }
        else {
            result.textContent = "It's a tie";
            message.textContent = "Rock ties with Rock";
        }
    }
}

function updateMove(playerChoice, computerChoice) {
    switch (playerChoice) {

        case "rock":
            playerMove.textContent = "✊";
            break;
        case "paper":
            playerMove.textContent = "✋";
            break;
        case "scissors":
            playerMove.textContent = "✌️";
            break;
    }

    switch (computerChoice) {

        case "rock":
            computerMove.textContent = "✊";
            break;
        case "paper":
            computerMove.textContent = "✋";
            break;
        case "scissors":
            computerMove.textContent = "✌️";
            break;
    }
}

function displayWinner() {
    let response;

    if (playerScore == 5) {
        response = confirm("You won!! \nWould You like to play again ?");
    }
    else if (computerScore == 5) {
        response = confirm("You lost!! \nWould You like to play again ?");
    }

    if (response) {
        result.textContent = "Let's Play !!";
        message.textContent = "First to win 5 points win the game";
        playerMove.textContent = "➖";
        computerMove.textContent = "➖";
        playerScoreBoard.textContent = "Player: 0";
        computerScoreBoard.textContent = "Computer: 0";
        playerScore = 0;
        computerScore = 0;
    }
}

rockbtn.addEventListener("click", () => playGame("rock"));
paperbtn.addEventListener("click", () => playGame("paper"));
scissorsbtn.addEventListener("click", () => playGame("scissors"));

function playGame(playerChoice) {
    
    const computerChoice = getComputerChoice();
    
    playRound(playerChoice, computerChoice);
    
    updateMove(playerChoice, computerChoice);
    
    playerScoreBoard.textContent = `Player: ${playerScore}`;
    computerScoreBoard.textContent = `Computer: ${computerScore}`;
    
    setTimeout(displayWinner, 300);
}