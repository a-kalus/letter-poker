/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameView = function (communityStackView, handView) {
  "use strict";
  var that = {};


  function setStoneLabel(stoneElement, letter, letterScore) {
    stoneElement.innerHTML = `${letter}<sub>${letterScore}</sub>`;
  }

  function flipStone(stoneElement, letter, letterScore) {
    setStoneLabel(stoneElement, letter, letterScore);
    stoneElement.style.visibility = "visible";
  }

  function onFlop(community, flopScore){
    for(var i=0; i<= 2; i++){
      flipStone(communityStackView[i], community[i], flopScore[i])
    }
  }

  function onTurn(community, turnScore){
    flipStone(communityStackView[3], community[3], turnScore);
  }

  function resetGameView(playerView){
    for(var i=0; i < playerView.length; i++){
      console.log("funkt");
      playerView[i].style.color = "white";
    }
    for(var y=0; y< communityStackView.length;y++){
      communityStackView[y].style.visibility = "hidden";
    }


  }

  function onRiver(community, riverScore){
    flipStone(communityStackView[4], community[4], riverScore);
  }
  
  function onHand(playerHand, hand1Score, hand2Score){
    setStoneLabel(handView[0], playerHand[0], hand1Score)
    setStoneLabel(handView[1], playerHand[1], hand2Score)
    handView[0].style.background ="black";
    handView[1].style.background ="black";
  }

  function updatePot (potView, pot){
    potView.innerHTML = "Pot: " + pot;
  }
  
  function initPlayers(playerView, numberPl, chipsPerPlayer){
    for(var i =0; i < numberPl; i++){
      playerView[i].style.visibility = "visible";
      playerView[i].innerHTML = "Player " + i + "</br>" + " " + chipsPerPlayer;
      console.log(playerView[i].innerHTML);

    }
  }
  
  function updatePlayerStack(playerView, updatedPlayerStack, currentPlayer){
    var playerStr  = "Player " + currentPlayer;
    for(var i=0; i < playerView.length; i++){
      if(!playerView[i].innerHTML.indexOf(playerStr)){
        playerView[i].innerHTML = "Player " + i + "</br>"+" " + updatedPlayerStack;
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
        playerView[i].className = "seat seat-active";
      }
      else {
        playerView[i].className = "seat";
      }
    }
  }

  function updatePlayerOut(id, playerView){
    for(var i=0; i < playerView.length; i++){
      var playerStr  = "Player " + id;
      if(!playerView[i].innerHTML.indexOf(playerStr)){
        playerView[i].style.color ="grey";
    }}
  }
  
  function changeHandToCurrentPlayer(){
    
  }

  function hideShowHand(){
    if(handView[0].style.background === "black"){ handView[0].style.background ="hsl(62, 81%, 88%)";
      handView[1].style.background ="hsl(62, 81%, 88%)";}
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