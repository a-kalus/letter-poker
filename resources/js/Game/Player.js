/* eslint-env browser */
/* global GameModel */

var Player = function (name, chips) {
    "use strict";
    var that = {},
        chipstack = chips,
        plName = name,
       
        hand = new Array(2),
        out = false,
        lastPlayerToMove = false,
        word = "",
        score = 0,
        allIn = false,
       
        potContribution = 0,
        amountBetted = 0;

    function setHand(c1, c2) {
        hand[0] = c1;
        hand[1] = c2;
       
    }

    function changeChipStack(difference) {
        chipstack = chipstack + difference;
        if (difference < 0) {
            amountBetted -= difference;
            potContribution -= difference;
        }
        
        console.log("amount betted: " + amountBetted)
        if (chipstack <= 0) {
            allIn = true;
            
        }
    }

    function setWord(input) {
        word = input;
    }
    function setScore(input) {
        score = input;
    }

    function setOut() {
        out = true;
    }

    function onNextGameRound() {
        amountBetted = 0;
        potContribution = 0;
        score =0;
        allIn = false;
        //forcedAllIn = false;
        out = false;
        if (getIfBroke()) {
            console.log("Player is broke")
            out = true;
        }
        hand = ["",""],
            lastPlayerToMove = false,
            word = "";
    }

    function onNextBettingRound() {
        amountBetted = 0;

    }

    function setlastPlayerToMove(lastToMove) {
        lastPlayerToMove = lastToMove;
    }
  /*  
    function forceAllIn(){
        allIn= true;
        forcedAllIn=true;
    }
*/
    function getAllIn() {
        return allIn;
    }
   /* function getForcedAllIn() {
        return forcedAllIn;
    }
    */

    function getChipStack() {
        return chipstack;
    }

    function getHand() {
        return hand;
    }

    function getIfOut() {
        /*if (allIn) {
            return true;
        }*/
        return out;
    }

    function getIflastPlayerToMove() {
        return lastPlayerToMove;
    }

    function getIfBroke() {
        if (chipstack <= 0) {
            return true
        }
        return false;
    }

    function getAmountBetted() {
        return amountBetted;
    }

    function getPotContribution() {
        return potContribution;
    }

    function getWord() {
        return word;
    }
    function getScore() {
        return score;
    }
    
    function getName(){
        return plName;
    }
    
    that.getName = getName
    that.getAllIn = getAllIn
    //that.getForcedAllIn = getForcedAllIn
    that.getAmountBetted = getAmountBetted
    that.getPotContribution = getPotContribution
    that.setOut = setOut
    that.setlastPlayerToMove = setlastPlayerToMove
    that.getIflastPlayerToMove = getIflastPlayerToMove
    that.changeChipStack = changeChipStack
    that.getChipStack = getChipStack
    that.getIfOut = getIfOut
    that.getIfBroke = getIfBroke
    that.setScore = setScore
    that.getScore = getScore
    that.setHand = setHand
    that.getHand = getHand
    that.getWord = getWord
    that.setWord = setWord
    that.onNextBettingRound = onNextBettingRound
    that.onNextGameRound = onNextGameRound
    return that;
};
module.exports = Player;