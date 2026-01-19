let humanScore=0, computerScore=0;
let roundNum=0;

function getComputerChoice(){
  let randNum=Math.random();
  if(randNum<1/3) return "rock";
  else if(randNum>=1/3 && randNum<2/3) return "paper";
  else return "scissors";
}

/*function getHumanChoice(){
  let userInput=prompt();
  return userInput;
}*/

function playRound(HumanChoice,ComputerChoice){
  if(HumanChoice=="rock"){
    if(ComputerChoice=="rock") return;
    else if(ComputerChoice=="paper"){
      computerScore++; return;
    }
    else{
      humanScore++; return;
    }
  }

  else if(HumanChoice=="paper"){
    if(ComputerChoice=="paper") return;
    else if(ComputerChoice=="scissors"){
      computerScore++; return;
    }
    else{
      humanScore++; return;
    }
  }

  else if(HumanChoice=="scissors"){
    if(ComputerChoice=='scissors') return;
    else if(ComputerChoice=="rock"){
      computerScore++; return;
    }
    else{
      humanScore++; return;
    }
  }
}

const choices = document.querySelectorAll("button");  // 选择所有按钮
const humanResult = document.querySelector("#human");
const computerResult = document.querySelector("#computer");
const roundTime = document.querySelector("h3");

choices.forEach(choice => {
  choice.addEventListener("click", (event) => {
    let target = event.target;
    roundNum++;

    switch(target.id){
      case 'rock':
        playRound("rock", getComputerChoice());
        break;
      case 'paper':
        playRound("paper", getComputerChoice());
        break;
      case 'scissors':
        playRound("scissors", getComputerChoice());
        break;
    }

    // 更新界面显示分数
    humanResult.textContent = `Human Score: ${humanScore}`;
    computerResult.textContent = `Computer Score: ${computerScore}`;
    roundTime.textContent = `Round: ${roundNum}`;

    if(humanScore==5)
      alert("You Win!");
    else if(computerScore==5)
      alert("You Lose!");


  });
});


  
  
