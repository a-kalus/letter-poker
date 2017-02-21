/* eslint-env browser */

var LetterPoker = LetterPoker || {};
LetterPoker = (function () {
  "use strict";


  var that = {},
    startMenu,
    gameController,
    view,
    input,
    model,
    players = [];

  function onGameStarted() {
    view.onHand(players[0].getHand());
    preFlop();
    //flop();
    //turn();
  }

 
  function lookUpWord() {
    if (LetterPoker.DataProvider.entryExists()) {
     //calculate wordValue
     
    } else {
      //wordValue = 0;
    }
   
  }

 function preFlop(){
     model.setCommunity();
     view.onPreflop(model.getCommunity());
 }

  function flop(){
    view.onFlop(model.getCommunity());
  }

  function turn(){
    view.onTurn(model.getCommunity());
  }

  function init(numberOfPlayers) {
   
    
   
    gameController = new LetterPoker.GameController()
    
    gameController.init();
    gameController.setGameStartedListener(onGameStarted);

    model = new LetterPoker.Model();
    
    view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"));
    

   
      //initPLayers
    for (var i = 0; i < numberOfPlayers; i++){
          var p = new LetterPoker.Player(i+1);
          p.setHand(model.drawLetter(),model.drawLetter());
          players.push(p);
      }
    onGameStarted();

      
  }

  that.init = init;
  return that;
}());