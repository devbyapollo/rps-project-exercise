let humanScore = 0;
let computerScore = 0;

<<<<<<< HEAD
=======
// Select DOM elements
const buttons = document.querySelectorAll("button");
const roundResult = document.querySelector("#round-result");
const scoreDisplay = document.querySelector("#score");
const winnerDisplay = document.querySelector("#winner");


>>>>>>> rps-ui
function getComputerChoice(str1 = "rock", str2 = "paper", str3 = "scissors") {
  let random = Math.floor(Math.random() * 3) + 1;
  if (random === 1) {
    return str1;
  } else if (random === 2) {
    return str2;
  } else {
    return str3;
  }
}

<<<<<<< HEAD
function getHumanChoice() {
  let humanPk = prompt("Input your choice - rock, paper or scissors to play: ");
  let userChoice = humanPk.toLowerCase();
  return userChoice;
}

// function playRound(humanChoice, computerChoice) {
//   if (humanChoice == computerChoice) {
//     console.log("Draw! Try again");
//   } else if (humanChoice == "rock" && computerChoice == "scissors") {
//     console.log("You win!, rock beats scissors.");
//     humanScore++;
//   } else if (computerChoice == "rock" && humanChoice == "scissors") {
//     console.log("You lose!, rock beats scissors.");
//     computerScore++;
//   } else if (humanChoice == "scissors" && computerChoice == "paper") {
//     console.log("You win!, scissors cuts paper.");
//     humanScore++;
//   } else if (computerChoice == "scissors" && humanChoice == "paper") {
//     console.log("You lose!, scissors cuts paper.");
//     computerScore++;
//   } else if (humanChoice == "paper" && computerChoice == "rock") {
//     console.log("You win!, paper beats rock");
//     humanScore++;
//   } else {
//     console.log("You lose!, paper beats rock.");
//     computerScore++;
//   }

//   playRound(humanSelection, computerSelection);
// }

// humanSelection = getHumanChoice();
// computerSelection = getComputerChoice();

function playGame() {
  function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
      console.log("Draw! Try again");
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
      console.log("You win!, rock beats scissors.");
      humanScore++;
    } else if (computerChoice == "rock" && humanChoice == "scissors") {
      console.log("You lose!, rock beats scissors.");
      computerScore++;
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
      console.log("You win!, scissors cuts paper.");
      humanScore++;
    } else if (computerChoice == "scissors" && humanChoice == "paper") {
      console.log("You lose!, scissors cuts paper.");
      computerScore++;
    } else if (humanChoice == "paper" && computerChoice == "rock") {
      console.log("You win!, paper beats rock");
      humanScore++;
    } else {
      console.log("You lose!, paper beats rock.");
      computerScore++;
    }
  }
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());
  playRound(getHumanChoice(), getComputerChoice());

  if (humanScore > computerScore) {
    return alert(
      "You won! " +
        "Your score: " +
        humanScore +
        " " +
        "Computer score: " +
        computerScore
    );
  } else if (humanScore < computerScore) {
    return alert(
      "You lose! " +
        "Your score: " +
        humanScore +
        " " +
        "Computer score: " +
        computerScore
    );
  } else {
    return alert(
      "Draw! " +
        "Your score: " +
        humanScore +
        " " +
        "Computer score: " +
        computerScore
    );
  }
}

playGame();
=======
// Moved playRound out of playGame so button clicks can call it directly
function playRound(humanChoice, computerChoice) {
  if (humanChoice == computerChoice) {
    roundResult.textContent = "Draw! Try again";
  } else if (humanChoice == "rock" && computerChoice == "scissors") {
    roundResult.textContent = "You win! Rock beats scissors.";
    humanScore++;
  } else if (computerChoice == "rock" && humanChoice == "scissors") {
    roundResult.textContent = "You lose! Rock beats scissors.";
    computerScore++;
  } else if (humanChoice == "scissors" && computerChoice == "paper") {
    roundResult.textContent = "You win! Scissors cuts paper.";
    humanScore++;
  } else if (computerChoice == "scissors" && humanChoice == "paper") {
    roundResult.textContent = "You lose! Scissors cuts paper.";
    computerScore++;
  } else if (humanChoice == "paper" && computerChoice == "rock") {
    roundResult.textContent = "You win! Paper beats rock.";
    humanScore++;
  } else {
    roundResult.textContent = "You lose! Paper beats rock.";
    computerScore++;
  }

  // Updated the running score in the DOM
  scoreDisplay.textContent = `Your score: ${humanScore} | Computer score: ${computerScore}`;

  // Check if someone reached 5 points
  checkWinner();
}

function checkWinner() {
  if (humanScore === 5 || computerScore === 5) {
    if (humanScore === 5) {
      winnerDisplay.textContent = `You won the game! Final score: ${humanScore} to ${computerScore}`;
    } else {
      winnerDisplay.textContent = `You lose the game! Final score: ${humanScore} to ${computerScore}`;
    }

    // Disable buttons so the game stops at 5 points
    buttons.forEach((button) => {
      button.disabled = true;
    });
  }
}

// Add event listeners to all three buttons
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const playerSelection = button.id; // Matches "rock", "paper", or "scissors"
    playRound(playerSelection, getComputerChoice());
  });
});
>>>>>>> rps-ui
