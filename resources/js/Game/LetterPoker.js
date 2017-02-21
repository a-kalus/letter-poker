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
       
        
        view.onHand(model.getCurrentPlayer().getHand());
    }

    function flop() {
       
        view.onFlop(model.getCommunity());
    }

    function turn() {
        
        view.onTurn(model.getCommunity());
    }

    function river() {

        view.onRiver(model.getCommunity());
    }

    function onCheckClicked() {
        model.onCheck();
    }

    function onRaiseClicked() {
        model.onRaise();
    }

    function onFoldClicked() {
        model.onFold();

    }

    function onLeaveGameClicked() {}

    function init(numberOfPlayers) {



        gameController = new LetterPoker.GameController(document.getElementsByClassName("btn btn-warning")[0], document.getElementsByClassName("btn btn-success")[0], document.getElementsByClassName("btn btn-primary")[0], document.getElementsByClassName("btn btn-danger")[0]);

        gameController.init();
        gameController.setGameStartedListener(onGameStarted);

        model = new LetterPoker.GameModel();
        

        view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"));

        gameController.setOnCheckListener(onCheckClicked);
        gameController.setOnRaiseListener(onRaiseClicked);
        gameController.setOnFoldListener(onFoldClicked);
        gameController.setOnLeaveGameListener(onLeaveGameClicked);

        model.setOnPreFlopListener(preFlop);
        model.setOnFlopListener(flop);
        model.setOnTurnListener(turn);
        model.setOnRiverListener(river);

        //onGameStarted();
        model.startGame(numberOfPlayers);

    }

    that.init = init;
    return that;
}());