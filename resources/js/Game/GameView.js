/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameView = function (communityStackView) {
  "use strict";
  var that = {};


  function onPreflop(community){
    for(var i=0; i<= 2; i++){
      communityStackView[i].innerHTML = community[i];
      communityStackView[i].style.visibility = "visible";
    }
  }

  function onFlop(community){
    communityStackView[3].innerHTML = community[3];
    communityStackView[3].style.visibility = "visible";
  }

  function onTurn(community){
    communityStackView[4].innerHTML = community[4];
    communityStackView[4].style.visibility = "visible";
  }

    

  that.onPreflop = onPreflop;
  that.onFlop = onFlop;
  that.onTurn = onTurn;
  return that;
};