/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function (leaveGameEl, raiseEl, checkEl, foldEl, logWordEl, wordInputEl, hideShowButton) {
    "use strict";    
   
    var that = {},

        onRaiseClicked,
        onCheckClicked,
        onFoldClicked,
        onWordLogged,
        onLeaveGameClicked,
        onHideShowHand;



    function init() {
        hideShowButton.addEventListener("click", hideShowHand);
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

    function hideShowHand(){
        onHideShowHand();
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

    function setHideShowListener(listener){
        onHideShowHand = listener;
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

    that.hideShowHand=hideShowHand;
    that.setGameStartedListener = setGameStartedListener;
    that.setHideShowListener=setHideShowListener;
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