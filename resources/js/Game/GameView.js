/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameView = function (communityStackView, handView) {
  "use strict";
  var that = {};


  function onFlop(community, flopScore){
    for(var i=0; i<= 2; i++){
      communityStackView[i].innerHTML = community[i] + "(" + flopScore[i] + ")";
      communityStackView[i].style.visibility = "visible";
    }
  }

  function onTurn(community, turnScore){
    communityStackView[3].innerHTML = community[3] + "(" + turnScore + ")";
    communityStackView[3].style.visibility = "visible";
  }

  function resetGameView(playerView){
    for(var i=0; i < playerView.length; i++){
      playerView[i].style.background = "green";
    }
    for(var y=0; y< communityStackView.length;y++){
      communityStackView[y].style.visibility = "hidden";
    }

  }

  function onRiver(community, riverScore){
    communityStackView[4].innerHTML = community[4] + "(" + riverScore + ")";
    communityStackView[4].style.visibility = "visible";
  }
  
  function onHand(playerHand, hand1Score, hand2Score){
    handView[0].innerHTML = playerHand[0] + "(" + hand1Score + ")";
    handView[1].innerHTML = playerHand[1] + "(" + hand2Score + ")";
    handView[0].style.background ="black";
    handView[1].style.background ="black";
  }

  function updatePot (potView, pot){
    console.log(potView.innerHTML);
    potView.innerHTML = "Pot: " + pot;
    
  }
  
  function initPlayers(playerView, numberPl, chipsPerPlayer){
    for(var i =0; i < numberPl; i++){
      playerView[i].style.visibility = "visible";
      playerView[i].innerHTML = "Player " + i + " " + chipsPerPlayer;
      console.log(playerView[i].innerHTML);

    }
  }
  
  function updatePlayerStack(playerView, updatedPlayerStack, currentPlayer){
    var playerStr  = "Player " + currentPlayer;
    for(var i=0; i < playerView.length; i++){
      if(!playerView[i].innerHTML.indexOf(playerStr)){
        playerView[i].innerHTML = "Player " + i + " " + updatedPlayerStack;
      }
    }
  }

  function updateActionAlert(actionView, message){
    actionView.innerHTML = "Event: " + message;
  }

  function updateCurrentPlayer(playerId, playerView){
    for(var i=0; i < playerView.length; i++){
      var playerStr  = "Player " + playerId;
      if(!playerView[i].innerHTML.indexOf(playerStr)){
        playerView[i].style.borderColor = "gold";
      }
      else{ playerView[i].style.borderColor = "black";}
    }
  }

  function updatePlayerOut(id, playerView){
    for(var i=0; i < playerView.length; i++){
      var playerStr  = "Player " + id;
      if(!playerView[i].innerHTML.indexOf(playerStr)){
        playerView[i].style.background = "red";
    }}
  }
  
  function changeHandToCurrentPlayer(){
    
  }

  function hideShowHand(){
    if(handView[0].style.background === "black"){ handView[0].style.background ="white";
      handView[1].style.background ="white";}
    else{ handView[0].style.background ="black";
      handView[1].style.background ="black";}


  }

  that.resetGameView=resetGameView;
  that.updatePlayerStack=updatePlayerStack;
  that.hideShowHand=hideShowHand;
  that.changeHandToCurrentPlayer=changeHandToCurrentPlayer;
  that.updatePlayerOut=updatePlayerOut;
  that.updateCurrentPlayer=updateCurrentPlayer;
  that.updateActionAlert = updateActionAlert;
  that.initPlayers = initPlayers;
  that.updatePot = updatePot;
  that.onHand = onHand;
  that.onRiver = onRiver;
  that.onFlop = onFlop;
  that.onTurn = onTurn;
  return that;
};