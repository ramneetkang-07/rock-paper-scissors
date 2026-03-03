function getComputerChoice() {
    let randomNo = Math.floor(Math.random() * 3);

    if (randomNo === 0) {
        return "rock";
    }
    else if (randomNo === 1) {
        return "paper";
    }
    else {
        return "scissor";
    }
}

function getHumanChoice() {
    return prompt("Enter your Choice").toLowerCase();
}

function playGame() {

    function playRound(humanChoice, computerChoice) {
        if (humanChoice == "paper") {

            if (computerChoice == "scissor") {
                computerScore += 1;
                console.log("You lose! Scissor beats Paper");
            }
            else if (computerChoice == "rock") {
                humanScore += 1;
                console.log("You won! Paper beats Rock");
            }
        }

        else if (humanChoice == "scissor") {
            if (computerChoice == "rock") {
                computerScore += 1;
                console.log("You lose! Rock beats Scissor");
            }
            else if (computerChoice == "paper") {
                humanScore += 1;
                console.log("You won! Scissor beats Paper");
            }
        }

        else if (humanChoice == "rock") {
            if (computerChoice == "paper") {
                computerScore += 1;
                console.log("You lose! Paper beats Rock");
            }
            else if (computerChoice == "scissor") {
                humanScore += 1;
                console.log("You won! Rock beats Scissor");
            }
        }
    }

    let humanScore = 0;
    let computerScore = 0;
    console.log("Let's begin the game!")

    for (let i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();

        console.log(`\nYour choice: ${humanChoice}`);
        console.log(`Computer Choice: ${computerChoice}`);

        playRound(humanChoice,computerChoice);
    }

    console.log(`\nYour Score: ${humanScore}`);
    console.log(`Computer Score: ${computerScore}`);

    if (humanScore > computerScore) {
        console.log(`You won by ${humanScore - computerScore} points!`);
    }
    else if (humanScore < computerScore) {
        console.log(`You lost by ${computerScore - humanScore} points!`);
    }
    else {
        console.log("It's a tie!");
    }
}

playGame()