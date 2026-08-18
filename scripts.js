let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randomNum = Math.floor(Math.random() * 3);

    switch (randomNum) {
        case 0:
            console.log("rock");
            return "rock";
        case 1:
            console.log("paper");
            return "paper";
        case 2:
            console.log("scissors");
            return "scissors";
    };
};

function getHumanChoice() {
    let userChoice = prompt("Choose rock, paper, or scissors");
    userChoice = userChoice.toLowerCase().toString();
    return userChoice;
};

function playRound(humanChoice, computerChoice){
    if(humanChoice == computerChoice){
        console.log("Tie!");
    }
    if(humanChoice == "rock" && computerChoice == "scissors"){
        console.log("You win! Rock beats scissors!");
        humanScore++;
    }
    if(humanChoice == "rock" && computerChoice == "paper"){
        console.log("You lose! Paper beats rock!");
        computerScore++;
    }
    if(humanChoice == "scissors" && computerChoice == "paper"){
        console.log("You win! Scissors beat paper!");
        humanScore++;
    }
    if(humanChoice == "scissors" && computerChoice == "rock"){
        console.log("You lose! Rock beats scissors!");
        computerScore++;
    }
    if(humanChoice == "paper" && computerChoice == "rock"){
        console.log("You win! Paper beast rock!");
        humanScore++;
    }
    if(humanChoice == "paper" && computerChoice == "scissors"){
        console.log("You lose! Scissors beat paper!");
        computerScore++;
    }
    console.log(`Score: ${humanScore} - ${computerScore}`)
};

function playGame(){
    while(humanScore != 5 && computerScore != 5){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if(humanScore > computerScore){
        console.log("GG. You destroyed this bot!");
    }
    else{
        console.log("You suck at this game! You lose!")
    }
};

playGame();
