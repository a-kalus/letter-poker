/* eslint-env browser */
/* global server */

GameModel = function (dataProvider, language, chips) {
    "use strict";
    var that = {},
        letterStack = "AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ", //add joker tiles
        ONE_POINT_CHARS = "AEILNORSTU",
        TWO_POINT_CHARS = "DG",
        THREE_POINT_CHARS = "BCMP",
        FOUR_POINT_CHARS = "FHVWY",
        FIVE_POINT_CHARS = "K",
        SIX_POINT_CHARS = "",
        EIGHT_POINT_CHARS = "JX",
        TEN_POINT_CHARS = "QZ",
        CHIPS_PER_PLAYER = chips,
        Player=require ('./Player.js'),
        
        community = Array(5),
        players = [],

        currentPlayerIndex,
        dealerIndex,

        bettingRound = 0,
        pot = 0,
        standardBlind = 10,
        smallBlind = standardBlind,
        bigBlind = 0,
        allPlayersAllin = false,

        onPreFlopped,
        onFlopped,
        onTurned,
        onRivered,
        onShowdown,
        sendMessage,
        onChangedPlayer,
        onPlayerLeft,
        onChipstackUpdated,
        onNewGameRound;

    if (language == "de") {
        letterStack = "AAAAABBCCDDDDEEEEEEEEEEEEEEEFFGGGHHHHIIIIIIJKKLLLMMMMNNNNNNNNNOOOPQRRRRRRSSSSTTTTTTUUUUUUVWXYZ", //add joker tiles
            ONE_POINT_CHARS = "ADEINRSTU",
            TWO_POINT_CHARS = "GHLO",
            THREE_POINT_CHARS = "BMWZ",
            FOUR_POINT_CHARS = "CFKP",
            FIVE_POINT_CHARS = "",
            SIX_POINT_CHARS = "ÄJÜV",
            EIGHT_POINT_CHARS = "ÖX",
            TEN_POINT_CHARS = "QY";
    }

    function startGame(numberOfPlayers) {
        initPlayers(numberOfPlayers);
        setCommunity();
        nextBettingRound();
        onChangedPlayer(currentPlayerIndex);

    }

    function drawLetter() {
        var r = Math.floor((Math.random() * letterStack.length));
        var c = letterStack.charAt(r)
        letterStack = letterStack.slice(0, r) + letterStack.slice(r + 1);
        return c;
    }

    function setCommunity() {
        community = Array(5);
        for (var i = 0; i < community.length; i++) {
            community[i] = drawLetter();
        }

    }

    function initPlayers(numberOfPlayers) {
        for (var i = 0; i < numberOfPlayers; i++) {
            var p = new Player(i + 1, CHIPS_PER_PLAYER);
            p.setHand(drawLetter(), drawLetter());
            players.push(p);

        }
        //setRandom?
        currentPlayerIndex = 0;
        dealerIndex = getIndexOfFinalPlayer(currentPlayerIndex,0);
        console.log("DEALER: " + dealerIndex)
        players[dealerIndex].setlastPlayerToMove(true);
        console.log(dataProvider)

    }

    function preFlop() {
        
        onPreFlopped();
        console.log("preFlop")

    }

    function flop() {
        smallBlind = 0;
        onFlopped();
        console.log("Flop")
    }

    function turn() {
        onTurned();
        console.log("Turn")

    }

    function river() {
        onRivered();
        console.log("River")

    }

    function showdown() {
        //onShowdown();
        sendMessage("Showdown!");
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
            return winningPlayersIndexes
        }
        for (var i = 0; i < bettingPlayerIndexes.length; i++) {

            var wordVal = getWordValue(players[bettingPlayerIndexes[i]].getWord(), bettingPlayerIndexes[i]);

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
        console.log("Player " + playerIndex + "s Hand is " + c1 + c2)
        if (validCombination(word, c1, c2) == false) {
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
        console.log("Player " + currentPlayerIndex + "s chipstack: " + players[currentPlayerIndex].getChipStack());
        if (currentPlayerIndex < players.length - 1) {

            currentPlayerIndex++;

        } else {
            currentPlayerIndex = 0;
        }

        if (players[currentPlayerIndex].getIfOut() == true) {

            if (playersIn != 0) {
                console.log("Player " + currentPlayerIndex + " must be skipped!")
                nextPlayer(playersIn - 1);
            } else {
                console.log("No player is in!")
            }
        }
        onChangedPlayer(currentPlayerIndex);
    }


    function onFold() {
        if (bettingRound > 4) {
            return;
        }
        if (bettingRound <= 1) {
            players[currentPlayerIndex].changeChipStack(-smallBlind);
            pot = pot + smallBlind;;
        }

        players[currentPlayerIndex].setOut();
        sendMessage("Player " + currentPlayerIndex + " is out!");
        onChipstackUpdated(currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        onPlayerLeft(currentPlayerIndex);

        if (getBettingPlayerIndexes().length == 0) {
            initNextGameRound();
        } else {

            if (players[currentPlayerIndex].getIflastPlayerToMove()) {
                console.log("Player " + currentPlayerIndex + " is final Player -> nextbettinground");
                adjustFinalPlayer();
                nextBettingRound();
            } else {
                nextPlayer(players.length);
                skipAllInPlayers();
                console.log("Player " + currentPlayerIndex + " is on turn");
            }
        }
    }

    function onCheck() {
        if (bettingRound > 4) {
            return;
        }

        pot = pot + smallBlind + bigBlind - players[currentPlayerIndex].getAmountBetted();
        players[currentPlayerIndex].changeChipStack(-(smallBlind + bigBlind) + players[currentPlayerIndex].getAmountBetted());

        onChipstackUpdated(currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        console.log("Player " + currentPlayerIndex + " checks " + parseInt(smallBlind + bigBlind) + " . Pot: " + pot);
        sendMessage("Player " + currentPlayerIndex + " checks " + parseInt(smallBlind + bigBlind));


        if (players[currentPlayerIndex].getIflastPlayerToMove() == true) {
            console.log("Player " + currentPlayerIndex + " is final Player -> nextbettinground");
            nextBettingRound();
        } else {
            nextPlayer(players.length);
            skipAllInPlayers();
            console.log("Player " + currentPlayerIndex + " is on turn");
        }

    }



    function onRaise(input) {
        if (bettingRound > 4) {
            return;
        }
        adjustFinalPlayer();

        bigBlind = bigBlind + parseInt(input);

        pot = pot + smallBlind + bigBlind - players[currentPlayerIndex].getAmountBetted();
        players[currentPlayerIndex].changeChipStack(-(smallBlind + bigBlind) + players[currentPlayerIndex].getAmountBetted());

        console.log("Player " + currentPlayerIndex + " raises by " +
            parseInt(input) + " . Pot: " + pot);
        sendMessage("Player " + currentPlayerIndex + " raises by " + parseInt(input));
        onChipstackUpdated(currentPlayerIndex, players[currentPlayerIndex].getChipStack());
        nextPlayer(players.length);
        skipAllInPlayers();
        console.log("Player " + currentPlayerIndex + " is on turn");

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

    function lookUpWord() {
        if (dataProvider.wordExists() == false) {
            players[currentPlayerIndex].setWord(players[currentPlayerIndex].getWord() + "(>invalid word<)");
        }
        onWordEvaluated();
    }

    function onWordEvaluated() {
        console.log("player" + currentPlayerIndex + "s word " + players[currentPlayerIndex].getWord())
        if (players[currentPlayerIndex].getIflastPlayerToMove()) {
            onAllWordsLoggedIn();
        } else {
            nextPlayer(players.length);
        }
    }

    /**
     * Necessary because german nounsc start uppercase and the german wiktionary is case sensitive
     */
    function lookUpWordCapitalized() {
        if (dataProvider.wordExists() == false) {
            var lowerCaseQuery = players[currentPlayerIndex].getWord().toLowerCase();
            dataProvider.update(lookUpWord, lowerCaseQuery, language);
        } else {
            onWordEvaluated();
        }

    }

    /**
     * handles word input. If the chosen language is german, the query will be checked with the first letter capitalized
     * before the word gets looked up in lowercase (as usual)
     */
    function onWordInput(input) {
 
        if (bettingRound != 5) {
            return;
        }
        players[currentPlayerIndex].setWord(input);

        if (language != "de") {
            dataProvider.update(lookUpWord, input.toLowerCase(), language);
        } else {
            input = input.toLowerCase();
            input = input.charAt(0).toUpperCase() + input.slice(1);
            console.log("input " + input);
            dataProvider.update(lookUpWordCapitalized, input, language);
        }


    }

    function onAllWordsLoggedIn() {
        var winners = calcWinners(getBettingPlayerIndexes()),
            winMessage = "Gewinner: Player ";

        for (var i = 0; i < winners.length; i++) {
            //if allIn -> handle all in and break
        }
        if (winners.length < 1) {
            console.log("no winner?");
        } else {
            for (var i = 0; i < winners.length; i++) {
                players[winners[i]].changeChipStack(Math.round(pot / winners.length));
                winMessage = winMessage + winners[i] + ", "
                onChipstackUpdated(winners[i], players[winners[i]].getChipStack());
                console.log(winners[i] + "is a winner");
            }
        }
        sendMessage(winMessage);
        initNextGameRound();

    }

    function initNextGameRound() {
        bettingRound = 1,
            pot = 0,
            smallBlind = standardBlind,
            bigBlind = 0,
            allPlayersAllin = false;

        for (var i = 0; i < players.length; i++) {
            players[i].onNextGameRound();
            players[i].setHand(drawLetter(), drawLetter());
        }

        currentPlayerIndex = dealerIndex;
        nextPlayer(players.length);
        dealerIndex = currentPlayerIndex;
        nextPlayer(players.length);
        adjustFinalPlayer();

        setCommunity();
        onNewGameRound();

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
                console.log("No player is in!")
            }
        }
        return firstPos;
    }

    //get index of the player who ends the round
    function getIndexOfFinalPlayer(index, iterations) {
        if (iterations > players.length) {
            console.log("All players all in");
            allPlayersAllin=true;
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
        players[getIndexOfFinalPlayer(currentPlayerIndex,0)].setlastPlayerToMove(true);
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

    function checkIfBetsPossible() {

        if (getBettingPlayerIndexes().length <= 1) {
            console.log("only " + getBettingPlayerIndexes().length + " players");
            return false;

        }
        /*
        var allInCount = 0;
        for (var i = 0; i < getBettingPlayerIndexes().length; i++) {
            //console.log("player"+players[getBettingPlayerIndexes()[i]]+" allin is "+ players[i].getAllIn());
            if (players[getBettingPlayerIndexes()[i]].getAllIn()) {
                allInCount++;
            }
        }
        if (allInCount == getBettingPlayerIndexes().length) {
            console.log("all players are allin");
            return false;

        }

*/

        return true;

    }

    function nextBettingRound() {
        bettingRound++;
        bigBlind = 0;
        currentPlayerIndex = getFirstPosition(players.length, dealerIndex);
        skipAllInPlayers();
        adjustFinalPlayer();
        onChangedPlayer(currentPlayerIndex);

        for (var i = 0; i < players.length; i++) {
            players[i].onNextBettingRound();
        }

        if (getBettingPlayerIndexes().length == 1) {
            onAllWordsLoggedIn();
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



    function setCurrentPlayerListener(listener) {
        onChangedPlayer = listener;
    }

    function setMessageListener(listener) {
        sendMessage = listener;
    }

    function setOnPreFlopListener(listener) {
        onPreFlopped = listener
    }

    function setOnFlopListener(listener) {
        onFlopped = listener
    }

    function setOnTurnListener(listener) {
        onTurned = listener
    }

    function setOnRiverListener(listener) {
        onRivered = listener
    }

    function setOnShowdownListener(listener) {
        onShowdown = listener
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


    that.players = players;
    that.startGame = startGame;
    that.onFold = onFold;
    that.onCheck = onCheck;
    that.onRaise = onRaise;
    that.onWordInput = onWordInput;
    that.getCommunity = getCommunity;
    that.getCurrentPlayer = getCurrentPlayer;
    that.getPot = getPot;
    that.getScoreForChar = getScoreForChar;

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
module.exports =GameModel;