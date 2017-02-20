/* eslint-env browser */
/* global LetterPoker */

LetterPoker.GameController = function () {
  "use strict";
  var that = {},
    ONE_POINT_CHARS = "AEILNORSTU",
	TWO_POINT_CHARS = "DG",
	THREE_POINT_CHARS = "BCMP",
	FOUR_POINT_CHARS = "FHVWY",
	FIVE_POINT_CHARS = "K",
	EIGHT_POINT_CHARS = "JX",
	TEN_POINT_CHARS = "QZ";
  

  function init() {
    //addEventListeners
      console.log(getScoreForChar("F"))
  }

  function onStartButtonClicked() {
    //onGameStarted();
  }
    
    function getScoreForChar(char){
        if (ONE_POINT_CHARS.indexOf(char) != -1) {
			return 1;
		}
		if (TWO_POINT_CHARS.indexOf(char) != -1) {
			return 2;
		}
		if (THREE_POINT_CHARS.indexOf(char) != -1) {
			return 3;
		}
		if (FOUR_POINT_CHARS.indexOf(char) != -1) {
			return 4;
		}
		if (FIVE_POINT_CHARS.indexOf(char) != -1) {
			return 5;
		}
		if (EIGHT_POINT_CHARS.indexOf(char) != -1) {
			return 8;
		}
		if (TEN_POINT_CHARS.indexOf(char) != -1) {
			return 10;
		}
		return 0;
        
    }


  function setGameStartedListener(listener) {
    //onGameStarted = listener;
  }

  that.setGameStartedListener = setGameStartedListener;

  that.init = init;
  return that;
};