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
  
  function onCheckClicked(){}
  
  function onRaiseClicked(){}
  
  function onFoldClicked(){}
  
  function onLeaveGameClicked(){}

  function init(numberOfPlayers) {



    gameController = new LetterPoker.GameController(document.getElementsByClassName("btn btn-primary")[0], document.getElementsByClassName("btn btn-primary")[1], document.getElementsByClassName("btn btn-primary")[2], document.getElementsByClassName("btn btn-primary")[3]);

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