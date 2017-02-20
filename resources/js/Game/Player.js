/* eslint-env browser */
/* global LetterPoker */

LetterPoker.Player = function (number) {
  "use strict";
  var that = {},
      chipstack=0,
      id="Player_"+number,
      hand= new Array(2);
    
    function setHand(c1, c2){
        hand[0]=c1;
        hand[1]=c2;
    }
    
  
    function getHand(){
        return hand;
    }


    
    that.setHand = setHand
    that.getHand = getHand
  return that;
};