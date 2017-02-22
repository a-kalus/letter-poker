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
        dataProvider;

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

    function showdown() {

    }

    function onCheckClicked() {
        model.onCheck();
    }

    function onRaiseClicked() {
        var raiseAmount = document.getElementsByClassName("raiseInput")[0].value;
        if (raiseAmount > 0) {
            model.onRaise(raiseAmount);
        }
        else {
            alert("no Raise");
        }
    }

    function onFoldClicked() {
        model.onFold();

    }

    function onLeaveGameClicked() {}

    function init(numberOfPlayers) {



        gameController = new LetterPoker.GameController(document.getElementsByClassName("btn btn-warning")[0], document.getElementsByClassName("btn btn-success")[1], document.getElementsByClassName("btn btn-primary")[0], document.getElementsByClassName("btn btn-danger")[0]);

        gameController.init();
        gameController.setGameStartedListener(onGameStarted);
        //dataProvider = new LetterPoker.DataProvider()
        model = new LetterPoker.GameModel(dataProvider);


        view = new LetterPoker.GameView(document.getElementsByClassName("community"), document.getElementsByClassName("hand"));

        gameController.setOnCheckListener(onCheckClicked);
        gameController.setOnRaiseListener(onRaiseClicked);
        gameController.setOnFoldListener(onFoldClicked);
        gameController.setOnLeaveGameListener(onLeaveGameClicked);
        
        

        model.setOnPreFlopListener(preFlop);
        model.setOnFlopListener(flop);
        model.setOnTurnListener(turn);
        model.setOnRiverListener(river);
        model.setOnShowdownListener(showdown);
        //onGameStarted();
        model.startGame(numberOfPlayers);

    }

    that.init = init;
    return that;
}());