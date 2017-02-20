/* eslint-env browser */

var LetterPoker = LetterPoker || {};
LetterPoker = (function () {
  "use strict";


  var that = {},
    startMenu,
    gameController,
    view,
    input,
    model;

  function onGameStarted() {
   
  }

 
  function lookUpWord() {
    if (LetterPoker.DataProvider.entryExists()) {
     //calculate wordValue
     
    } else {
      //wordValue = 0;
    }
   
  }

 

  function init() {
    //var testButton = document.getElementsByClassName(">><<")[0],
    //testButton2 = document.getElementsByClassName("button)[0];
    
   
    gameController = new LetterPoker.GameController()
    
    gameController.init();
    gameController.setGameStartedListener(onGameStarted);

    model = new LetterPoker.Model();
    view = new LetterPoker.GameView();
      console.log(model.drawLetter());
   
  }

  that.init = init;
  return that;
}());