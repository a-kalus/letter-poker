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

        States = {
            undecided: 0,
            call: 1,
            raise: 2,
            fold: 3
        },
        state = States.undecided;

    function setHand(c1, c2) {
        hand[0] = c1;
        hand[1] = c2;
    }

    function changeChipStack(difference) {
        chipstack = chipstack + difference;
    }

    function setWord(input) {
        word = input;
    }

    function setOut() {
        out = true;
    }

    function onNextGameRound() {
        hand = new Array(2),
        out = false,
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