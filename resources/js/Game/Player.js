/* eslint-env browser */
/* global GameModel */

LetterPoker.GameModel.Player = function (number, chips) {
    "use strict";
    var that = {},
        chipstack = chips,
        id = "Player_" + number,
        hand = new Array(2),
        out = false,
        lastPlayerToMove = false,
        word = "",
        allIn = false,
        amountBetted = 0;

    function setHand(c1, c2) {
        hand[0] = c1;
        hand[1] = c2;
    }

    function changeChipStack(difference) {
        chipstack = chipstack + difference;
        if(difference <0 ){amountBetted -= difference;}
        console.log("amount betted by "+id+": "+amountBetted)
        if (chipstack <= 0) {
            allIn = true;
            console.log("ALLIN");
        }
    }

    function setWord(input) {
        word = input;
    }

    function setOut() {
        out = true;
    }

    function onNextGameRound() {
        amountBetted = 0;
        allIn = false;
        out = false;
        if (getIfBroke()) {
            console.log("ersbroke")
            out = true;
        }
        hand = new Array(2),
            lastPlayerToMove = false,
            word = "";
    }
    
      function onNextBettingRound() {
        amountBetted = 0;
     
    }

    function setlastPlayerToMove(lastToMove) {
        lastPlayerToMove = lastToMove;
    }
    
    function GetAllIn() {
        return allIn;
    }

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
    
    function getAmountBetted(){
        return amountBetted;
    }

    function getWord() {
        return word;
    }
    that.getAllIn = GetAllIn
    that.getAmountBetted = getAmountBetted
    that.setOut = setOut
    that.setlastPlayerToMove = setlastPlayerToMove
    that.getIflastPlayerToMove = getIflastPlayerToMove
    that.changeChipStack = changeChipStack
    that.getChipStack = getChipStack
    that.getIfOut = getIfOut
    that.getIfBroke = getIfBroke
    that.setHand = setHand
    that.getHand = getHand
    that.getWord = getWord
    that.setWord = setWord
    that.onNextBettingRound = onNextBettingRound
    that.onNextGameRound = onNextGameRound
    return that;
};