/* eslint-env browser */

var LetterPoker = LetterPoker || {};
LetterPoker = (function () {
    "use strict";


    var that = {},
        gameController,
        view,
        model;

    function onGameStarted() {
        //preFlop();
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

    function preFlop() {
        view.onHand(model.getCurrentPlayer().getHand(), model.getScoreForChar(model.getCurrentPlayer().getHand()[0]),model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));

    }

    function flop() {
        var flopScore = [model.getScoreForChar(model.getCommunity()[0]), model.getScoreForChar(model.getCommunity()[1]), model.getScoreForChar(model.getCommunity()[2])];
        view.onFlop(model.getCommunity(), flopScore);
    }

    function turn() {
        view.onTurn(model.getCommunity(), model.getScoreForChar(model.getCommunity()[3]));
    }

    function river() {

        view.onRiver(model.getCommunity(), model.getScoreForChar(model.getCommunity()[4]));
    }

    function showdown() {

    }

    function onCheckClicked() {
        model.onCheck();
        view.updatePot(document.getElementsByClassName("pot")[0], model.getPot());
    }

    function onRaiseClicked() {
        var raiseAmount = document.getElementsByClassName("raiseInput")[0].value;
        document.getElementById("raiseInput").value = "";
        if (raiseAmount > 0) {
            model.onRaise(raiseAmount);
          document.getElementById("noRaise").style.visibility = "hidden";
          document.getElementById("collapseExample"). className = "collapse";
        } else {
          document.getElementById("noRaise").style.visibility = "visible";
        }
        view.updatePot(document.getElementsByClassName("pot")[0], model.getPot());

    }

    function onFoldClicked() {
        model.onFold();
    }

    function sendMessage(message) {
        view.updateActionAlert(document.getElementsByClassName("alert alert-success")[0], message);
    }

    function onChangedPlayer(currentPlayer) {
        view.updateCurrentPlayer(currentPlayer, document.getElementsByClassName("player"));
        view.onHand(model.getCurrentPlayer().getHand(), model.getScoreForChar(model.getCurrentPlayer().getHand()[0]),model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));
        
    }
  
    function onHideShowHand(){
        view.hideShowHand();
    }
    
    function setupNewGameRound(){
      view.onHand(model.getCurrentPlayer().getHand(), model.getScoreForChar(model.getCurrentPlayer().getHand()[0]),model.getScoreForChar(model.getCurrentPlayer().getHand()[1]));
      view.resetGameView(document.getElementsByClassName("player"));
      //view.updateActionAlert(document.getElementsByClassName("alert alert-success")[0], "NEW ROUND");
      view.updatePot(document.getElementsByClassName("pot")[0], 0);
    }

    function onLeaveGameClicked() {}
    
    function onWordLogged(input){
      model.onWordInput(input);
      document.getElementById("wordInput").value = "";
    }

    function onPlayerLeft(playerOutId) {
        view.updatePlayerOut(playerOutId, document.getElementsByClassName("player"));
    }

    function onChipstackUpdated(currentPlayer, updatedStack){
      view.updatePlayerStack(document.getElementsByClassName("player"), updatedStack, currentPlayer);
    }

    function init(numberOfPlayers, chipsPerPlayer) {



        gameController = new LetterPoker.GameController(document.getElementById("leaveGame"), document.getElementById("checkRaise"), document.getElementById("checkButton"),
          document.getElementById("foldButton"), document.getElementById("logWordButton"), document.getElementById("wordInput"), document.getElementById("hideShowHand"));

        gameController.init();
        gameController.setGameStartedListener(onGameStarted);

        model = new LetterPoker.GameModel(LetterPoker.DataProvider, "de");
        view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"));
        view.initPlayers(document.getElementsByClassName("player"), numberOfPlayers, chipsPerPlayer);

        gameController.setOnCheckListener(onCheckClicked);
        gameController.setOnRaiseListener(onRaiseClicked);
        gameController.setOnFoldListener(onFoldClicked);
        gameController.setOnWordListener(onWordLogged);
        gameController.setOnLeaveGameListener(onLeaveGameClicked);
        gameController.setHideShowListener(onHideShowHand);




        model.setOnPreFlopListener(preFlop);
        model.setOnFlopListener(flop);
        model.setOnTurnListener(turn);
        model.setOnRiverListener(river);
        model.setOnShowdownListener(showdown);
        model.setCurrentPlayerListener(onChangedPlayer);
        model.setOnPlayerLeftListener(onPlayerLeft);
        model.setPlayersChipstackUpdatedListener(onChipstackUpdated);
        model.setOnNewGameRoundListener(setupNewGameRound);

        //onGameStarted();
        model.startGame(numberOfPlayers, chipsPerPlayer);
        model.setMessageListener(sendMessage);

    }

    that.onPlayerLeft = onPlayerLeft;
    that.onChangedPlayer = onChangedPlayer;
    that.sendMessage = sendMessage;
    that.init = init;
    return that;
}());