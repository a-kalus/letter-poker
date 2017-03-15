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
        broke = false,
        allIn = false;

    function setHand(c1, c2) {
        hand[0] = c1;
        hand[1] = c2;
    }

    function changeChipStack(difference) {
        chipstack = chipstack + difference;
        if (chipstack <= 0) {
            out = true;
            allIn = true;
        }
    }

    function setWord(input) {
        word = input;
    }

    function setOut() {
        out = true;
    }

    function setBroke() {
        broke = true;
    }

    function onNextGameRound() {
        if (broke == false) {
            out = false;
        }
        hand = new Array(2),
            lastPlayerToMove = false,
            word = "";
    }

    function setlastPlayerToMove(lastToMove) {
        lastPlayerToMove = lastToMove;
    }

    function getChipStack() {
        return chipstack;
    }

    function getHand() {
        return hand;
    }

    function getIfOut() {
        if (broke == true) {
            return true;
        }
        return out;
    }

    function getIflastPlayerToMove() {
        return lastPlayerToMove;
    }

    function getWord() {
        return word;
    }

    that.States = States
    that.state = state
    that.setOut = setOut
    that.setBroke = setBroke
    that.setlastPlayerToMove = setlastPlayerToMove
    that.getIflastPlayerToMove = getIflastPlayerToMove
    that.changeChipStack = changeChipStack
    that.getChipStack = getChipStack
    that.getIfOut = getIfOut
    that.setHand = setHand
    that.getHand = getHand
    that.getWord = getWord
    that.setWord = setWord
    that.onNextGameRound = onNextGameRound
    return that;
};