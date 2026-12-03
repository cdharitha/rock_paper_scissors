function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    

    const getComputerChoice = () => {
        const randomNumber = Math.floor(Math.random() * 3);

        switch (randomNumber) {
            case 0:
                return "rock";
            case 1:
                return "paper";
            case 2:
                return "scissors";
        }
    };

    const getHumanChoice = () => {
        let humanChoice = prompt("Please choose rock, paper, or scissors");
        
        
        if (!humanChoice) {
            return null;
        }
        
        return humanChoice.toLowerCase();
    };

    const playRound = (humanChoice, computerChoice) => {
        if (!humanChoice) {
            return "Round cancelled because of empty/cancelled input.";
        }

        if (humanChoice === computerChoice) {
            return "You Tie! You both picked " + humanChoice;
        } else if (
            (humanChoice === "rock" && computerChoice === "scissors") ||
            (humanChoice === "paper" && computerChoice === "rock") ||
            (humanChoice === "scissors" && computerChoice === "paper")
        ) {
            humanScore++; // <-- Human score එක 1කින් වැඩි කිරීම
            return "You Win! " + humanChoice + " beats " + computerChoice;
        } else if (
            (humanChoice === "rock" && computerChoice === "paper") ||
            (humanChoice === "paper" && computerChoice === "scissors") ||
            (humanChoice === "scissors" && computerChoice === "rock")
        ) {
            computerScore++; // <-- Computer score එක 1කින් වැඩි කිරීම
            return "You Lose! " + computerChoice + " beats " + humanChoice;
        } else {
            return "Invalid input. Please choose rock, paper, or scissors.";
        }
    };

    for (let i = 1; i <= 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        const result = playRound(humanSelection, computerSelection);
        alert(`Round ${i}:\n${result}\n\nCurrent Score -> You: ${humanScore} | Computer: ${computerScore}`);
    }

    if (humanScore > computerScore) {
        alert(`FINAL RESULT: You won the game! (${humanScore} - ${computerScore})`);
    } else if (computerScore > humanScore) {
        alert(`FINAL RESULT: Computer won the game! (${computerScore} - ${humanScore})`);
    } else {
        alert(`FINAL RESULT: It's an overall Tie! (${humanScore} - ${computerScore})`);
    }

}

playGame();