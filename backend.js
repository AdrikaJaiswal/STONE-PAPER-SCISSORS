const choices = ['stone', 'paper', 'scissor'];
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");

function playGame(playerChoice){

    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";
    
    if(playerChoice === computerChoice){
        result = "Lo! A most perplexing equipoise!";
    }
    else{
        switch(playerChoice){
            case 'stone':
                result = (computerChoice === "paper") ? "Fie upon thee! Thy poor mettle hath failed!" : "Hark! The laurel crown is thine!";
                break;
            case 'paper':
                result = (computerChoice === "scissor") ? "Fie upon thee! Thy poor mettle hath failed!" : "Hark! The laurel crown is thine!";
                break;
            case 'scissor':
                result = (computerChoice === "stone") ? "Fie upon thee! Thy poor mettle hath failed!" : "Hark! The laurel crown is thine!";
                break;
        }
    }         

    playerDisplay.textContent = `THY CHOICE: ${playerChoice}`;
    computerDisplay.textContent = `FORTUNE'S CAST: ${computerChoice}`;
    resultDisplay.textContent = result;


}