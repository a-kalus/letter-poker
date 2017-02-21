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

    

  that.onHand = onHand;
  that.onRiver = onRiver;
  that.onFlop = onFlop;
  that.onTurn = onTurn;
  return that;
};