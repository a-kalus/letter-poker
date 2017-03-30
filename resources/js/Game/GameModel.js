/* eslint-env browser */
/* global server */

GameModel = function (dataProvider, language, chips, modelId) {
    "use strict";
    var that = {},
        letterStack = "AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ",
        ONE_POINT_CHARS = "AEILNORSTU",
        TWO_POINT_CHARS = "DG",
        THREE_POINT_CHARS = "BCMP",
        FOUR_POINT_CHARS = "FHVWY",
        FIVE_POINT_CHARS = "K",
        SIX_POINT_CHARS = "",
        EIGHT_POINT_CHARS = "JX",
        TEN_POINT_CHARS = "QZ",

        STR_CHECK = " checks (-",
        STR_CALL = " calls the bet of ",
        STR_RAISE = " raises by ",
        STR_FOLD = " folds.",
        STR_LOGGED = " has logged a word.",
        STR_INVALID = "(invalid word)",
        STR_POT_TO = "Pot goes to: ",
        STR_SIDEPOT_OF = "Sidepot of ",
        STR_SIDEPOT_TO = " goes to: ",
        STR_UNCALLED_HANDS = "Uncalled Hands! Pot goes to: ",
        STR_CONGRATS = "Congratulations ",
        STR_GAME_WON = "! You have won the game!",
        STR_LOG_HINT = "(Please enter your word).",
        STR_QUIT = " has left the game.",
        WIN_CODE =true,
        LOOSE_CODE=false,

        CHIPS_PER_PLAYER = chips,
        Player = require("./Player.js"),

        community = Array(5),
        players = [],

        currentPlayerIndex,
        dealerIndex,

        bettingRound = 0,
        sidePot = 0,
        pot = 0,
        standardBlind = CHIPS_PER_PLAYER / 100,
        blind = standardBlind,
        raisedBlind = 0,
        allPlayersAllin = false,

        onPreFlopped,
        onFlopped,
        onTurned,
        onRivered,
        onShowdown,
        sendMessage,
        sendGameOverAlert,
        onChangedPlayer,
        onPlayerLeft,
        onChipstackUpdated,
        onNewGameRound,
        showTiles;

    if (language == "de") {
        letterStack = "AAAAABBCCDDDDEEEEEEEEEEEEEEEFFGGGHHHHIIIIIIJKKLLLMMMMNNNNNNNNNOOOPQRRRRRRSSSSTTTTTTUUUUUUVWXYZ",
            ONE_POINT_CHARS = "ADEINRSTU",
            TWO_POINT_CHARS = "GHLO",
            THREE_POINT_CHARS = "BMWZ",
            FOUR_POINT_CHARS = "CFKP",
            FIVE_POINT_CHARS = "",
            SIX_POINT_CHARS = "ÄJÜV",
            EIGHT_POINT_CHARS = "ÖX",
            TEN_POINT_CHARS = "QY",

            STR_CHECK = " checkt (-",
            STR_CALL = " geht mit. Einsatz ",
            STR_RAISE = " erhöht um ",
            STR_FOLD = " ist raus.",
            STR_LOGGED = " hat ein Wort eingeloggt.",
            STR_INVALID = "(ungültiges Wort)",
            STR_POT_TO = "Der Pot geht an: ",
            STR_SIDEPOT_OF = "Der Sidepot von ",
            STR_SIDEPOT_TO = " geht an: ",
            STR_UNCALLED_HANDS = "Uncalled Hands! " + STR_POT_TO,
            STR_CONGRATS = "Herzlichen Glückwunsch ",
            STR_GAME_WON = "! Du hast das Spiel gewonnen!",
            STR_LOG_HINT = "(Bitte geben Sie ihr Wort ein.)",
            STR_QUIT = " hat das Spiel verlassen.";
    }

    function startGame(nameList) {
        initPlayers(nameList);
        setCommunity();
        nextBettingRound();
        onChangedPlayer(that, currentPlayerIndex);

    }

    function drawLetter() {
        var r = Math.floor((Math.random() * letterStack.length));
        var c = letterStack.charAt(r);
        letterStack = letterStack.slice(0, r) + letterStack.slice(r + 1);
        return c;
    }

    function setCommunity() {
        community = Array(5);
        for (var i = 0; i < community.length; i++) {
            community[i] = drawLetter();
        }

    }

    function initPlayers(nameList) {
        var numberOfPlayers = nameList.length;
        for (var i = 0; i < numberOfPlayers; i++) {
            var p = new Player(nameList[i], CHIPS_PER_PLAYER);
            p.setHand(drawLetter(), drawLetter());
            players.push(p);
        }
        currentPlayerIndex = Math.floor((Math.random() * numberOfPlayers));
        dealerIndex = getIndexOfFinalPlayer(currentPlayerIndex, 0);
        players[dealerIndex].setlastPlayerToMove(true);
    }

    function getDealerIndex() {
        return dealerIndex;
    }

    function preFlop() {
        //preflop überflüssig?

        onPreFlopped(that);
        sendMessage(modelId, "Preflop.");

    }

    function flop() {
        blind = 0;
        onFlopped(that);
        sendMessage(modelId, "Flop.");
    }

    function turn() {
        onTurned(that);
        sendMessage(modelId, "Turn.");

    }

    function river() {
        onRivered(that);
        sendMessage(modelId, "River.");

    }

    function showdown() {
        onChangedPlayer(that, -1);
        onShowdown(modelId, getBettingPlayerIndexes());
        sendMessage(modelId, "Showdown! " + STR_LOG_HINT);
    }

    /**
     * Returns an array that contains the index of the player with the most valued word
     * and the players who got a word with the same value
     */
    function calcWinners(bettingPlayerIndexes) {
        var winningPlayersIndexes = [],
            highestWordValue = 0;

        if (bettingPlayerIndexes.length == 1) {
            winningPlayersIndexes.push(bettingPlayerIndexes[0]);
            return winningPlayersIndexes;
        }
        for (var i = 0; i < bettingPlayerIndexes.length; i++) {

            var wordVal = getWordValue(players[bettingPlayerIndexes[i]].getWord(), bettingPlayerIndexes[i]);
            players[bettingPlayerIndexes[i]].setScore(wordVal);

            if (winningPlayersIndexes.length == 0) {
                winningPlayersIndexes.push(bettingPlayerIndexes[i]);
                highestWordValue = wordVal;
            } else {

                if (wordVal > highestWordValue) {
                    winningPlayersIndexes = [];
                    highestWordValue = wordVal;
                    winningPlayersIndexes.push(bettingPlayerIndexes[i]);
                } else {
                    if (wordVal == highestWordValue) {
                        winningPlayersIndexes.push(bettingPlayerIndexes[i]);
                    }
                }
            }
        }
        return winningPlayersIndexes;
    }

    function getWordValue(word, playerIndex) {

        var c1 = players[playerIndex].getHand()[0],
            c2 = players[playerIndex].getHand()[1];
        console.log("Player " + playerIndex + "s Hand is " + c1 + c2);
        if (validCombination(word, c1, c2) == false) {
            return 0;
        }
        if (word.length == 1) {
            return 0;
        }

        var value = 0;
        for (var i = 0; i < word.length; i++) {
            value += getScoreForChar(word.charAt(i));
        }

        return value;

    }

    /**
     * Determines the player who is next and saves his index in currentPlayerIndex.
     * Informs the listener that this player is on turn now.
     */

    function nextPlayer(playersIn) {
        if (currentPlayerIndex < players.length - 1) {

            currentPlayerIndex++;

        } else {
            currentPlayerIndex = 0;
        }

        if (players[currentPlayerIndex].getIfOut() == true) {

            if (playersIn != 0) {
                nextPlayer(playersIn - 1);
            } else {
                console.log("No player is in!");
            }
        }
        onChangedPlayer(that, currentPlayerIndex);
    }

    function onFold(pos) {
        if (pos != currentPlayerIndex) {
            return;
        }
        if (bettingRound > 4) {
            return;
        }
        if (bettingRound <= 1) {
            dealChips(blind, 0);
        }

        players[currentPlayerIndex].setOut();
        
        sendMessage(modelId, players[currentPlayerIndex].getName() + STR_FOLD);
        onChipstackUpdated(modelId, currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        onPlayerLeft(modelId, currentPlayerIndex);

        if (getBettingPlayerIndexes().length == 0) {
            initNextGameRound();
        } else {

            if (players[currentPlayerIndex].getIflastPlayerToMove()) {
                adjustFinalPlayer();
                nextBettingRound();
            } else {
                if (getBettingPlayerIndexes().length == 1) {
                    onUncalledHands();
                } else {
                    nextPlayer(players.length);
                    skipAllInPlayers();
                }
            }
        }
    }

    function onCheck(pos) {
        if (pos != currentPlayerIndex) {
            return;
        }
        if (bettingRound > 4) {
            return;
        }

        dealChips(blind + raisedBlind, players[currentPlayerIndex].getAmountBetted());

        onChipstackUpdated(modelId, currentPlayerIndex, players[currentPlayerIndex].getChipStack());

        if (raisedBlind > 0) {
            sendMessage(modelId, players[currentPlayerIndex].getName() + STR_CALL + parseInt(blind + raisedBlind));
        } else {
            sendMessage(modelId, players[currentPlayerIndex].getName() + STR_CHECK + parseInt(blind + raisedBlind) + "$).");
        }

        if (players[currentPlayerIndex].getIflastPlayerToMove() == true) {

            nextBettingRound();
        } else {
            nextPlayer(players.length);
            skipAllInPlayers();

        }

    }

    function dealChips(toPay, plBetted) {
        var plChips = players[currentPlayerIndex].getChipStack();
        toPay = toPay - plBetted;

        if (plChips <= toPay) {
            pot = pot + plChips;
            players[currentPlayerIndex].changeChipStack(-plChips);
            sendMessage(modelId, "All In.");
        } else {
            pot = pot + toPay;
            players[currentPlayerIndex].changeChipStack(-toPay);
        }
    }

    function onRaise(input, pos) {
        if (pos != currentPlayerIndex) {
            return;
        }
        if (bettingRound > 4) {
            return;
        }
        adjustFinalPlayer();

        var oldRaise = raisedBlind;

        raisedBlind = raisedBlind + parseInt(input);

        if (players[currentPlayerIndex].getChipStack() < (blind + raisedBlind - players[currentPlayerIndex].getAmountBetted())) {
            raisedBlind = players[currentPlayerIndex].getChipStack() - blind + players[currentPlayerIndex].getAmountBetted();
        }
        
        if((raisedBlind-oldRaise)===0){onCheck(pos);return;}
        //TODO: dealchips statt unteren 2 zeilen
        pot = pot + blind + raisedBlind - players[currentPlayerIndex].getAmountBetted();
        players[currentPlayerIndex].changeChipStack(-(blind + raisedBlind) + players[currentPlayerIndex].getAmountBetted());

        sendMessage(modelId, players[currentPlayerIndex].getName() + STR_RAISE + parseInt(raisedBlind - oldRaise) + "$.");

        onChipstackUpdated(modelId, currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        nextPlayer(players.length);
        skipAllInPlayers();
    }

    function skipAllInPlayers() {
        var i = getBettingPlayerIndexes().length;
        while (players[currentPlayerIndex].getAllIn() && (i > 0)) {
            nextPlayer(players.length);
            i--;
            if (i == 0) {
                allPlayersAllin = true;

            }
        }
    }

    function lookUpWord(id) {

        if (dataProvider.wordExists() == false) {
            players[id].setWord(players[id].getWord() + STR_INVALID);
        }
        onWordEvaluated(id);
    }

    function onWordEvaluated(id) {

        var wait = false;
        for (var i = 0; i < getBettingPlayerIndexes().length; i++) {
            console.log("player" + getBettingPlayerIndexes()[i] + "s word " + players[getBettingPlayerIndexes()[i]].getWord());
            if (players[getBettingPlayerIndexes()[i]].getWord() === "") {
                wait = true;
            }
        }
        if (wait == false) {
            onAllWordsLoggedIn();
        }

    }

    /**
     * Necessary because german nouns start uppercase and the german wiktionary is case sensitive
     */
    function lookUpWordCapitalized(id) {
        if (dataProvider.wordExists() == false) {
            var lowerCaseQuery = players[id].getWord().toLowerCase();
            dataProvider.update(lookUpWord, lowerCaseQuery, language, id);
        } else {
            onWordEvaluated(id);
        }

    }

    /**
     * handles word input. If the chosen language is german, the query will be checked with the first letter capitalized
     * before the word gets looked up in lowercase (as usual)
     */
    function onWordInput(input, id) {

        if (bettingRound != 5) {
            return;
        }
        if (input==undefined||input.length<=1){input="(invalid input)"}

        sendMessage(modelId, players[id].getName() + STR_LOGGED);
        players[id].setWord(input.toUpperCase());

        if (language != "de") {
            dataProvider.update(lookUpWord, input.toLowerCase(), language, id);
        } else {
            input = input.toLowerCase();
            input = input.charAt(0).toUpperCase() + input.slice(1);
            console.log("input " + input);
            dataProvider.update(lookUpWordCapitalized, input, language, id);
        }

    }

    function onAllWordsLoggedIn() {

        var winners = calcWinners(getBettingPlayerIndexes()),
            winMessage = STR_POT_TO;

        dealWinners(winners, winMessage);

        //send win message and show tiles
        var hands = [];
        for (var i = 0; i < getBettingPlayerIndexes().length; i++) {
            sendMessage(modelId, players[getBettingPlayerIndexes()[i]].getName() + ": " + players[getBettingPlayerIndexes()[i]].getWord() + "  (" + players[getBettingPlayerIndexes()[i]].getScore() + " p.)");

            var hand = [getBettingPlayerIndexes()[i], players[getBettingPlayerIndexes()[i]].getHand(), getScoreForChar(players[getBettingPlayerIndexes()[i]].getHand()[0]), getScoreForChar(players[getBettingPlayerIndexes()[i]].getHand()[1]), ];
            hands.push(hand);
        }

        showTiles(modelId, hands);
        initNextGameRound();

    }

    function dealWinners(winners, winMessage) {
        var dealt = 0;
        if (winners.length < 1) {
            console.log("no winner?");
            return;
        }
        for (var i = 0; i < winners.length; i++) {
            var win = pot;
            if (players[winners[i]].getAllIn() == true) {

                win = (getWinForAllinPl(players[winners[i]]) + sidePot);
                if (win > pot) {
                    console.log("win " + win + " > " + "pot" + pot);
                    win = pot;
                }
            }
            console.log(players[winners[i]].getName() + "is a winner, wins " + (Math.round(win / winners.length)) + " minus Contribution of " + players[winners[i]].getPotContribution());

            players[winners[i]].changeChipStack(Math.round(win / winners.length));
            dealt += Math.round(win / winners.length);
            winMessage = winMessage + players[winners[i]].getName() + ", ";
            onChipstackUpdated(modelId, winners[i], players[winners[i]].getChipStack());

        }

        sidePot = pot - dealt;
        if (sidePot != 0) {
            handleSidePot(winners);
            winMessage = winMessage + "The Rest of " + sidePot + " remains in the Pot.";
        }
        sendMessage(modelId, winMessage);

    }

    function handleSidePot(winners) {
        console.log("SidePot: " + sidePot);
        var notAllinPls = [];
        for (var j = 0; j < winners.length; j++) {
            if (players[winners[j]].getAllIn() == false) {
                notAllinPls.push(winners[j]);
            }
        }
        if (notAllinPls.length != 0) {
            pot = sidePot;
            dealWinners(notAllinPls, STR_SIDEPOT_OF + sidePot + STR_SIDEPOT_TO);

        } else {
            var runnerUps = [];
            for (var i = 0; i < getBettingPlayerIndexes().length; i++) {
                if (winners.indexOf(getBettingPlayerIndexes()[i]) == -1) {
                    runnerUps.push(getBettingPlayerIndexes()[i]);
                }
            }
            if (runnerUps.length == 0) {
                console.log("SidePot of " + sidePot + " remains in the pot");
            } else {
                pot = sidePot;
                dealWinners(calcWinners(runnerUps), STR_SIDEPOT_OF + sidePot + STR_SIDEPOT_TO);
            }
        }
    }

    function getWinForAllinPl(player) {
        var win = 0;
        for (var i = 0; i < players.length; i++) {
            console.log("Player " + i + " contributed " + players[i].getPotContribution());
            if (players[i].getPotContribution() > player.getPotContribution()) {
                win = win + player.getPotContribution();
                console.log("becomes" + player.getPotContribution());
            } else {
                win = win + players[i].getPotContribution();
            }
        }
        return win;
    }

    function initNextGameRound() {
        bettingRound = 1,
            pot = sidePot,
            //sidePot = 0,
            blind = standardBlind,
            raisedBlind = 0,
            allPlayersAllin = false;

        var playersLeft = [];
        for (var i = 0; i < players.length; i++) {
            players[i].onNextGameRound();
            players[i].setHand(drawLetter(), drawLetter());

            if (players[i].getChipStack() > 0) {
                playersLeft.push(i);
            }else{onGameOver(i,false)}
        }
        if (playersLeft.length == 1) {
            onGameOver(playersLeft[0],true);
            return;
        }

        currentPlayerIndex = dealerIndex;
        nextPlayer(players.length);
        dealerIndex = currentPlayerIndex;
        nextPlayer(players.length);
        adjustFinalPlayer();

        setCommunity();
        onNewGameRound(that);

    }

    function onGameOver(index, won) {
        sendGameOverAlert(modelId,won,index);
        if(won){sendMessage(modelId, STR_CONGRATS + players[index].getName() + STR_GAME_WON);}else{sendMessage(modelId, players[index].getName()+STR_QUIT)}
    }

    function getCommunity() {
        return community.slice();
    }

    /**
     * Returns the betting player on the dealer's left
     */
    function getFirstPosition(playersIn, dealer) {
        var firstPos;
        if (dealer < players.length - 1) {
            firstPos = dealer + 1;

        } else {
            firstPos = 0;
        }

        if (players[firstPos].getIfOut() == true) {
            if (playersIn != 0) {
                return getFirstPosition(playersIn - 1, firstPos);
            } else {
                console.log("No player is in!");
            }
        }
        return firstPos;
    }

    //get index of the player who ends the round
    function getIndexOfFinalPlayer(index, iterations) {
        if (iterations > players.length) {
            console.log("All players all in");
            allPlayersAllin = true;
            return index;
        }

        if (index > 0) {
            var j = index - 1;
            if (players[j].getIfOut() == false) {
                if (bettingRound > 4) {
                    return j;
                } else {
                    if (players[j].getAllIn() == false) {
                        return j;
                    }
                }

            }
            return getIndexOfFinalPlayer(j, iterations + 1);
        }
        return getIndexOfFinalPlayer(players.length, iterations + 1);
    }

    //rechooses the player who ends the round
    function adjustFinalPlayer() {
        for (var i = 0; i < players.length; i++) {
            players[i].setlastPlayerToMove(false);
        }
        players[getIndexOfFinalPlayer(currentPlayerIndex, 0)].setlastPlayerToMove(true);
    }

    function getBettingPlayerIndexes() {
        var list = [];
        for (var i = 0; i < players.length; i++) {
            if (players[i].getIfOut() == false) {
                list.push(i);
            }
        }
        return list;
    }

    /**
     * Returns whether the query is a combination of the community letters and char1 and char2
     */
    function validCombination(query, char1, char2) {
        var possibleLetters = getCommunity();
        possibleLetters.push(char1);
        possibleLetters.push(char2);
        possibleLetters = possibleLetters.toString();

        query = query.toUpperCase();
        for (var i = 0; i < query.length; i++) {
            if (possibleLetters.indexOf(query.charAt(i)) === -1) {
                return false;
            }
            possibleLetters = possibleLetters.replace(query.charAt(i), " ");
        }
        return true;
    }

    function onUncalledHands() {
        var winMessage = STR_UNCALLED_HANDS;
        var winners = [getBettingPlayerIndexes()[0], ];
        dealWinners(winners, winMessage);
        //players[getBettingPlayerIndexes()[0]].changeChipStack(pot);
        //onChipstackUpdated(getBettingPlayerIndexes()[0], players[getBettingPlayerIndexes()[0]].getChipStack());
        //sendMessage("Due >>Uncalled Hands<< the pot goes to Player " + getBettingPlayerIndexes()[0]);
        initNextGameRound();

    }

    function onGameLeft(pos) {
        players[pos].changeChipStack(-players[pos].getChipStack());
        if (bettingRound == 5) {
            players[pos].setWord(" (left the game)");
            players[pos].setScore(0);
            onWordEvaluated(pos);
        } else {
            if (currentPlayerIndex == pos) {
                onFold(pos);
            } else {
                players[pos].setOut();
            }
        }
        onChipstackUpdated(modelId, pos, players[pos].getChipStack());
        sendMessage(modelId, players[pos].getName() + STR_QUIT);
        if (getBettingPlayerIndexes().length == 1) {
            onUncalledHands();
        }
    }

    function nextBettingRound() {
        bettingRound++;
        raisedBlind = 0;
        if (bettingRound < 5) {
            currentPlayerIndex = getFirstPosition(players.length, dealerIndex);
            skipAllInPlayers();
            adjustFinalPlayer();
            onChangedPlayer(that, currentPlayerIndex);
        }

        for (var i = 0; i < players.length; i++) {
            players[i].onNextBettingRound();
        }

        if (getBettingPlayerIndexes().length == 1) {
            onUncalledHands();
            return;
        }

        switch (bettingRound) {
        case 1:
            preFlop();
            break;
        case 2:
            flop();
            break;
        case 3:
            turn();
            break;
        case 4:
            river();
            break;
        case 5:
            showdown();
            break;
        default:
            break;
        }

        if (allPlayersAllin && (bettingRound < 5)) {
            nextBettingRound();
        }

    }

    function getScoreForChar(char) {
        if (ONE_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 1;
        }
        if (TWO_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 2;
        }
        if (THREE_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 3;
        }
        if (FOUR_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 4;
        }
        if (FIVE_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 5;
        }
        if (SIX_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 5;
        }
        if (EIGHT_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 8;
        }
        if (TEN_POINT_CHARS.indexOf(char.toUpperCase()) != -1) {
            return 10;
        }
        return 0;

    }

    function getPot() {
        return pot;
    }

    function getCurrentPlayer() {
        return players[currentPlayerIndex];
    }

    function getModelId() {
        return modelId;
    }

    function setCurrentPlayerListener(listener) {
        onChangedPlayer = listener;
    }

    function setMessageListener(listener) {
        sendMessage = listener;
    }
    
    function setGameOverListener(listener) {
        sendGameOverAlert = listener;
    }

    function setOnPreFlopListener(listener) {
        onPreFlopped = listener;
    }

    function setOnFlopListener(listener) {
        onFlopped = listener;
    }

    function setOnTurnListener(listener) {
        onTurned = listener;
    }

    function setOnRiverListener(listener) {
        onRivered = listener;
    }

    function setOnShowdownListener(listener) {
        onShowdown = listener;
    }

    function setOnPlayerLeftListener(listener) {
        onPlayerLeft = listener;
    }

    function setPlayersChipstackUpdatedListener(listener) {
        onChipstackUpdated = listener;
    }

    function setOnNewGameRoundListener(listener) {
        onNewGameRound = listener;
    }

    function setShowTilesListener(listener) {
        showTiles = listener;
    }

    that.getDealerIndex = getDealerIndex;
    that.players = players;
    that.startGame = startGame;
    that.onFold = onFold;
    that.onCheck = onCheck;
    that.onRaise = onRaise;
    that.onWordInput = onWordInput;
    that.onGameLeft = onGameLeft;
    that.getCommunity = getCommunity;
    that.getCurrentPlayer = getCurrentPlayer;
    that.getPot = getPot;
    that.getScoreForChar = getScoreForChar;
    that.getModelId = getModelId;
    
    that.setGameOverListener = setGameOverListener;
    that.setShowTilesListener = setShowTilesListener;
    that.setOnPreFlopListener = setOnPreFlopListener;
    that.setOnFlopListener = setOnFlopListener;
    that.setOnTurnListener = setOnTurnListener;
    that.setOnRiverListener = setOnRiverListener;
    that.setOnShowdownListener = setOnShowdownListener;
    that.setOnPlayerLeftListener = setOnPlayerLeftListener;
    that.setOnNewGameRoundListener = setOnNewGameRoundListener;
    that.setPlayersChipstackUpdatedListener = setPlayersChipstackUpdatedListener;
    that.setCurrentPlayerListener = setCurrentPlayerListener;
    that.setMessageListener = setMessageListener;
    return that;
};
module.exports = GameModel;