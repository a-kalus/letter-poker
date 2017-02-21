/* eslint-env browser */
/* global LetterPoker */

LetterPoker.Model = function () {
  "use strict";
  var that = {},
    letterStack = "AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ__",
    ONE_POINT_CHARS = "AEILNORSTU",
	TWO_POINT_CHARS = "DG",
	THREE_POINT_CHARS = "BCMP",
	FOUR_POINT_CHARS = "FHVWY",
	FIVE_POINT_CHARS = "K",
	EIGHT_POINT_CHARS = "JX",
	TEN_POINT_CHARS = "QZ",
	communityStack = document.getElementsByClassName("community");
    
    function drawLetter(){
        var r = Math.floor((Math.random() * letterStack.length));
        var c = letterStack.charAt(r)
        letterStack = letterStack.slice(0, r) + letterStack.slice(r+1);
        return c;
    }

		function setCommunity(){
      for(var i=0; i<= communityStack.length-1; i++){
        communityStack[i].innerHTML = drawLetter();
      }
    }

		function getCommunity(){
			return communityStack;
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

    that.drawLetter = drawLetter;
		that.setCommunity = setCommunity;
		that.getCommunity = getCommunity;
  return that;
};