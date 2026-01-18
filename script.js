let humanScore=0, computerScore=0;

function getComputerChoice(){
  let randNum=Math.random();
  if(randNum<1/3) return "rock";
  else if(randNum>=1/3 && randNum<2/3) return "paper";
  else return "scissors";
}

function getHumanChoice(){
  let userInput=prompt();
  return userInput;
}

function playRound(HumanChoice,ComputerChoice){
  if(HumanChoice=="rock"){
    if(ComputerChoice=='rock') return;
    else if(ComputerChoice=="paper"){
      computerScore++; return;
    }
    else{
      humanScore++; return;
    }
  }

  if(HumanChoice=="paper"){
    if(ComputerChoice=='paper') return;
    else if(ComputerChoice=="scissors"){
      computerScore++; return;
    }
    else{
      humanScore++; return;
    }
  }

  if(HumanChoice=="scissors"){
    if(ComputerChoice=='scissors') return;
    else if(ComputerChoice=="rock"){
      computerScore++; return;
    }
    else{
      humanScore++; return;
    }
  }
}

function playGame(){
  for(let i=0;i<5;i++){
    let a=getHumanChoice(),b=getComputerChoice();
    let humanSelection = a.toLowerCase();
    let computerSelection = b.toLowerCase();
    playRound(humanSelection,computerSelection);
    console.log("Human Score:"+humanScore);
    console.log("Computer Score:"+computerScore);
  }
}

console.log(playGame());