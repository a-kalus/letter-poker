/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function (leaveGame, raise, check, fold) {
  "use strict";
  var that = {},
    onRaiseClicked,
    onCheckClicked,
    onFoldClicked,
    onLeaveGameClicked;
    
  

  function init() {
    raise.addEventListener("click", onRaise);
    check.addEventListener("click", onCheck);
    fold.addEventListener("click", onFold);
    //leaveGame.addEventListener("click", onLeaveGame);
  }

  function onStartButtonClicked() {
    //onGameStarted();
  }

  function onRaise(){
    onRaiseClicked();
  }

  function onCheck(){
    onCheckClicked();
  }

  function onFold(){
    onFoldClicked();
  }

  function onLeaveGame(){
    onLeaveGameClicked();
  }

  function setOnRaiseListener(listener){
    onRaiseClicked = listener;
  }

  function setOnCheckListener(listener){
    onCheckClicked = listener;
  }

  function setOnFoldListener(listener){
    onFoldClicked = listener;
  }

  function setOnLeaveGameListener(listener){
    onLeaveGameClicked = listener;
  }

  function setGameStartedListener(listener) {
    //onGameStarted = listener;
    
  }

  that.setGameStartedListener = setGameStartedListener;

  that.onRaise = onRaise;
  that.onCheck = onCheck;
  that.onFold = onFold;
  that.onLeaveGame = onLeaveGame;
  that.setOnRaiseListener = setOnRaiseListener;
  that.setOnCheckListener = setOnCheckListener;
  that.setOnLeaveGameListener = setOnLeaveGameListener;
  that.setOnFoldListener = setOnFoldListener;
  that.init = init;
  return that;
};