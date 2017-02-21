/* eslint-env browser */
/* global GameModel */

LetterPoker.GameModel.Player = function (number) {
  "use strict";
  var that = {},
      chipstack=0,
      id="Player_"+number,
      hand= new Array(2),
    
      States ={
          undecided:0,
          call:1,
          raise:2,
          fold:3
      },
      state=States.undecided;
    
    function setHand(c1, c2){
        hand[0]=c1;
        hand[1]=c2;
    }
    
  
    function getHand(){
        return hand;
    }

    that.States=States
    that.state = state
    that.setHand = setHand
    that.getHand = getHand
  return that;
};