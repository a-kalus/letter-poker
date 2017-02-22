/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameView = function (communityStackView, handView) {
  "use strict";
  var that = {};


  function onFlop(community){
    for(var i=0; i<= 2; i++){
      communityStackView[i].innerHTML = community[i];
      communityStackView[i].style.visibility = "visible";
    }
  }

  function onTurn(community){
    communityStackView[3].innerHTML = community[3];
    communityStackView[3].style.visibility = "visible";
  }

  function onRiver(community){
    communityStackView[4].innerHTML = community[4];
    communityStackView[4].style.visibility = "visible";
  }
  
  function onHand(playerHand){
    handView[0].innerHTML = playerHand[0];
    handView[1].innerHTML = playerHand[1];
  }

  function updatePot (potView, pot){
    console.log(potView.innerHTML);
    potView.innerHTML = "Pot: " + pot;
  }
  
  function initPlayers(playerView, numberPl){
    for(var i =0; i < numberPl; i++){
      playerView[i].style.visibility = "visible";
      playerView[i].innerHTML = "Player " + i;
    }
  }

  function updateActionAlert(actionView, message){
    actionView.innerHTML = "Event: " + message;
  }

  function updateCurrentPlayer(playerInd, playerView){
    for(var i=0; i < playerView.length; i++){
      if(playerView[i].innerHTML === "Player " + playerInd){
        playerView[i].style.borderColor = "gold";
      }
      else{ playerView[i].style.borderColor = "black";}
    }
  }

  function updatePlayerOut(id, playerView){
    for(var i=0; i < playerView.length; i++){
      if(playerView[i].innerHTML === "Player " + id){
        playerView[i].style.background = "red";
    }}
  }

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