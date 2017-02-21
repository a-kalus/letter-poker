/* eslint-env browser */
/* global GameModel */

LetterPoker.GameModel.Player = function (number) {
  "use strict";
  var that = {},
      chipstack=0,
      id="Player_"+number,
      hand= new Array(2),
      out=false,
    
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
    
    function changeChipStack(difference){
        chipstack = chipstack + difference;
        
    }
    
    function setOut(){
        out = true;
    }
  
    function getHand(){
        return hand;
    }
    
    function getIfOut(){
        return out;
    }

    that.States=States
    that.state = state
    that.setOut = setOut
    that.changeChipStack = changeChipStack
    that.getIfOut = getIfOut
    that.setHand = setHand
    that.getHand = getHand
  return that;
};