/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function (leaveGameEl, raiseEl, checkEl, foldEl, logWordEl, wordInputEl) {
    "use strict";
    var that = {},
        onRaiseClicked,
        onCheckClicked,
        onFoldClicked,
        onWordLogged,
        onLeaveGameClicked;



    function init() {
        raiseEl.addEventListener("click", onRaise);
        checkEl.addEventListener("click", onCheck);
        foldEl.addEventListener("click", onFold);
        logWordEl.addEventListener("click", onWord);
        //leaveGame.addEventListener("click", onLeaveGame);
    }

    function onStartButtonClicked() {
        //onGameStarted();
    }

    function onRaise() {
        onRaiseClicked();
    }

    function onCheck() {
        onCheckClicked();
    }

    function onFold() {
        onFoldClicked();
    }
    
    function onWord(){
        onWordLogged(wordInputEl.value);
    }


    function onLeaveGame() {
        onLeaveGameClicked();
    }

    function setOnRaiseListener(listener) {
        onRaiseClicked = listener;
    }

    function setOnCheckListener(listener) {
        onCheckClicked = listener;
    }

    function setOnFoldListener(listener) {
        onFoldClicked = listener;
    }
    
    function setOnWordListener(listener) {
        onWordLogged = listener;
    }

    function setOnLeaveGameListener(listener) {
        onLeaveGameClicked = listener;
    }

    function setGameStartedListener(listener) {
        //onGameStarted = listener;

    }

    that.setGameStartedListener = setGameStartedListener;

    that.onRaise = onRaise;
    that.onCheck = onCheck;
    that.onFold = onFold;
    that.onWord = onWord;
    that.onLeaveGame = onLeaveGame;
    that.setOnRaiseListener = setOnRaiseListener;
    that.setOnCheckListener = setOnCheckListener;
    that.setOnLeaveGameListener = setOnLeaveGameListener;
    that.setOnFoldListener = setOnFoldListener;
    that.setOnWordListener = setOnWordListener;
    that.init = init;
    return that;
};