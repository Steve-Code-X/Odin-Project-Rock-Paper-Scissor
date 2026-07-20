// creating score variables for the game
let humanScore = 0;
let computerScore = 0;



// Get the computer's choice for the game
function getComputerChoice() {
     const randomNumber = Math.floor(Math.random() * 3);

     if (randomNumber === 0) {
        return 'rock';
     } else if (randomNumber === 1) {
            return 'paper';
     } else {
            return 'scissors';
          }

}


console.log(getComputerChoice());


// Get the user's choice for the game
function humanChoice(){
     const humanChoice = prompt("Enter your choice (rock, paper, or scissors):");
     return humanChoice.toUpperCase();
}

console.log(humanChoice());

// 