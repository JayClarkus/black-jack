var dealerSum = 0;
var playerSum = 0;

var dealerAceCount = 0;
var playerAceCount = 0;

var hidden;
var deck;

var canHit = true;
var win = false;
var tieGame = false;
var buttonMade = false;

window.onload = function() {
    buildDeck();
    shuffleDeck();
    startGame();
}

function buildDeck(){
    let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
    let types = ["C", "D", "H", "S"];
    deck = [];
    
    for(let i=0; i < types.length; i++){
        for(let j=0; j<values.length; j++){
            deck.push(values[j]+"-"+types[i]);
        }
    }
}

function shuffleDeck(){
    for(let i=0; i<deck.length; i++){
        let j = Math.floor(Math.random() * deck.length)
        let temp = deck[i];
        deck[i] = deck[j];
        deck[j] = temp;
    }
}

function startGame(){
    hidden = deck.pop();
    dealerSum += getValue(hidden);
    dealerAceCount += checkAce(hidden);

    let cardImg = document.createElement("img");
    let card = deck.pop();
    cardImg.src = "./cards/"+card+".png";
    dealerSum += getValue(card);
    dealerAceCount += checkAce(card);
    document.getElementById("dealer-cards").append(cardImg);
    
    for(let i=0; i<2;i++){
        cardImg = document.createElement("img");
        card = deck.pop();
        cardImg.src = "./cards/"+card+".png";
        playerSum += getValue(card);
        playerAceCount += checkAce(card);
        document.getElementById("player-cards").append(cardImg);
    }
    
    document.getElementById("hit").addEventListener("click", hit);
    document.getElementById("stand").addEventListener("click", stand);
}

function hit(){
    if(!canHit){
       return;
    }
    let cardImg = document.createElement("img");
        let card = deck.pop();
        cardImg.src = "./cards/"+card+".png";
        playerSum += getValue(card);
        playerAceCount += checkAce(card);
        document.getElementById("player-cards").append(cardImg);
    
    if(reduceAce(playerSum, playerAceCount) > 21){
       canHit = false;
    }
}

function stand(){
    dealerSum = reduceAce(dealerSum, dealerAceCount);
    playerSum = reduceAce(playerSum, playerAceCount);
    
    canHit = false;
    document.getElementById("hidden").src = "./cards/"+hidden+".png";

    while(dealerSum < 17){
        let cardImg = document.createElement("img");
        let card = deck.pop();
        cardImg.src = "./cards/"+card+".png";
        dealerSum += getValue(card);
        dealerAceCount += checkAce(card);
        document.getElementById("dealer-cards").append(cardImg);
    }

    let message = "";
    if(playerSum > 21){
        message = "BUST!";
    }
    else if(dealerSum > 21){
        message = "YOU WIN!";
		win = true;
    }
    else if(playerSum == dealerSum){
        message = "TIE GAME!";
		tieGame = true;
    }
    else if(playerSum > dealerSum){
        message = "YOU WIN!";
		win = true;
    }
    else if(playerSum < dealerSum){
        message = "YOU LOSE!";
    }
    
    document.getElementById("dealer-sum").innerText = dealerSum;
    document.getElementById("player-sum").innerText = playerSum;
    document.getElementById("results").innerText = message;
	
	if(!buttonMade){
		makeReplayButton();
	}
	document.getElementById("replay").addEventListener("click", reloadPage);
	
	if(tieGame){
		document.getElementById("results").style.color = "white";
	}
	else if(win){
		document.getElementById("results").style.color = "#9DC454";
	} else {
		document.getElementById("results").style.color = "#C47B54";
	}
	
	window.scrollTo({
	  top: document.body.scrollHeight,
	  behavior: 'smooth'
	}); 
}

function getValue(card){
    let data = card.split("-");
    let value = data[0];
    
    if(isNaN(value)){
        if(value == "A"){
            return 11;
        }
        return 10;
    }
    return parseInt(value);
}

function checkAce(card){
    if(card[0] == "A"){
       return 1;
    }
    return 0;
}

function reduceAce(playerSum, playerAceCount){
    while(playerSum>21 && playerAceCount>0){
        playerSum -= 10;
        playerAceCount -= 1;
    }
    return playerSum;
}

function reloadPage(){
	location.reload();
}

function makeReplayButton(){
	buttonMade = true;
	let restartDiv = document.getElementById("restart");
    let restartButton = document.createElement("button");
    restartButton.textContent = "New Deal";
	restartButton.id = "replay";
    restartDiv.appendChild(restartButton);
}