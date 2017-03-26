/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function (leaveGameEl, raiseEl, checkEl, foldEl, logWordEl, wordInputEl,/* hideShowButton,*/ quitGameButton) {
    "use strict";    
   
    var that = {},

        onRaiseClicked,
        onCheckClicked,
        onFoldClicked,
        onWordLogged,
        onLeaveGameClicked,
        onHideShowHand,
        quitGameClicked;



    function init() {
        // hideShowButton.addEventListener("click", hideShowHand);
        raiseEl.addEventListener("click", onRaise);
        checkEl.addEventListener("click", onCheck);
        foldEl.addEventListener("click", onFold);
        logWordEl.addEventListener("click", onWord);
        quitGameButton.addEventListener("click", onQuitGame);
    }

    function onQuitGame(){
        quitGameClicked();
    }

    function onRaise() {
        onRaiseClicked();
    }

    function onCheck() {
        onCheckClicked();
    }

    // function hideShowHand(){
    //     onHideShowHand();
    // }

    function onFold() {
        onFoldClicked();
    }
    
    function onWord(){
        onWordLogged(wordInputEl.value);
        
    }


    function onLeaveGame() {
        onLeaveGameClicked();
    }

    function onQuitGameListener(listener){
        quitGameClicked=listener;
    }

    // function setHideShowListener(listener){
    //     onHideShowHand = listener;
    // }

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

    function setGameStartedListener(listener) {
        //onGameStarted = listener;

    }

    that.onQuitGame=onQuitGame;
    that.onQuitGameListener=onQuitGameListener;
    // that.hideShowHand=hideShowHand;
    that.setGameStartedListener = setGameStartedListener;
    // that.setHideShowListener=setHideShowListener;
    that.onRaise = onRaise;
    that.onCheck = onCheck;
    that.onFold = onFold;
    that.onWord = onWord;
    that.onLeaveGame = onLeaveGame;
    that.setOnRaiseListener = setOnRaiseListener;
    that.setOnCheckListener = setOnCheckListener;
    that.setOnFoldListener = setOnFoldListener;
    that.setOnWordListener = setOnWordListener;
    that.init = init;
    return that;
};