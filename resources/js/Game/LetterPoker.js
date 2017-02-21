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
    preFlop();
    //flop();
    //turn();
    //river();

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
   view.onHand(model.getCurrentPlayer().getHand());
 }

  function flop(){
    view.onFlop(model.getCommunity());
  }

  function turn(){
    view.onTurn(model.getCommunity());
  }

  function river(){
    view.onRiver(model.getCommunity());
  }
  
  function onCheckClicked(){
    console.log("as");
  }
  
  function onRaiseClicked(){
    console.log("as");
  }
  
  function onFoldClicked(){
    console.log("as");
  }
  
  function onLeaveGameClicked(){
    console.log("as");
  }

  function init(numberOfPlayers) {



    gameController = new LetterPoker.GameController(document.getElementsByClassName("btn btn-warning")[0], document.getElementsByClassName("btn btn-success")[0], document.getElementsByClassName("btn btn-primary")[0], document.getElementsByClassName("btn btn-danger")[0]);

    gameController.init();
    gameController.setGameStartedListener(onGameStarted);

    model = new LetterPoker.GameModel();
    model.initPlayers(numberOfPlayers);
    //console.log(model.players[1].getHand()[1])
    view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"));

    gameController.setOnCheckListener(onCheckClicked);
    gameController.setOnRaiseListener(onRaiseClicked);
    gameController.setOnFoldListener(onFoldClicked);
    gameController.setOnLeaveGameListener(onLeaveGameClicked);




    onGameStarted();

      
  }

  that.init = init;
  return that;
}());