/**
 * Created by joshuabenker on 25.03.17.
 */

LetterPoker.GameMenu = function (createGameButton) {
  "use strict";
  var that = {},
    createNewGame;

  function init(){
    console.log("asdasd");
    createGameButton.addEventListener('click', onCreateNewGame);
  }

  function onCreateNewGame(){
    createNewGame();
  }

  function setCreateNewGameListener(listener){
    createNewGame = listener;
  }

  that.init=init;
  that.onCreateNewGame = onCreateNewGame;
  that.setCreateNewGameListener=setCreateNewGameListener;
  return that;
  
};
