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
   
  }

 
  function lookUpWord() {
    if (LetterPoker.DataProvider.entryExists()) {
     //calculate wordValue
     
    } else {
      //wordValue = 0;
    }
   
  }

 

  function init(numberOfPlayers) {
   
    
   
    gameController = new LetterPoker.GameController()
    
    gameController.init();
    gameController.setGameStartedListener(onGameStarted);

    model = new LetterPoker.Model();
    view = new LetterPoker.GameView();
    console.log(model.getCommunity());
    model.setCommunity();
      for (var i = 0; i < numberOfPlayers; i++){
          var p = new LetterPoker.Player(i+1);
          p.setHand(model.drawLetter(),model.drawLetter());
          players.push(p);
      }

      
  }

  that.init = init;
  return that;
}());