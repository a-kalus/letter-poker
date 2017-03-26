/* eslint-env browser */
/* global request */
var request = require('./../../../vendors/request/request.js');

DataProvider = function () {
    "use strict";

    const API_URL = "https://{{lang}}.wiktionary.org/w/api.php?action=query&origin=*&format=json&prop=extracts&exchars=20&explaintext&titles={{title}}",
        KEY = "key";
    var that = {},
        language,
        data;

    function onSuccess(callback, id, dataForQuery) {
        data[KEY] = JSON.parse(dataForQuery);
        callback(id);
    }

    function update(callback, query, lang, id) {
        language = lang;
        var url = API_URL;
        url = url.replace("{{lang}}", lang.toLowerCase());
        url = url.replace("{{title}}", query);
        console.log(url)
        var options;
        data = {};
        options = {
            url: url,
            success: onSuccess.bind(query, callback, id),
        };
        //TODO: on success failed
        request.get(options);
    }

    /**
     * Checks whether the entry's word has a meaning in a specific language
     * this is necessay to guarantee that the entry does not only refer to other languages
     */
    function extractContainsLanguage() {
        var extract = JSON.stringify(data[KEY]);
        if (language == "en") {
            if (extract.indexOf("English") != -1) {
                return true
            }
            if (extract.indexOf("Translingual") != -1) {
                return true
            }
        } else if (language == "de") {
            if (extract.toLowerCase().indexOf("deutsch") != -1) {
                return true
            }
            if (extract.toLowerCase().indexOf("international") != -1) {
                return true
            }
        }
        return false;
    }
    //TODO: rename to wordExists in all ressouces
    function wordExists() {

        //check if entry exists
        console.log(extractContainsLanguage());
        var id = parseInt(Object.keys(data[KEY].query.pages)[0])
        if (id === -1) {
            return false;
        }

        //check the language
        if (extractContainsLanguage() == false) {
            return false;
        }


        return true;
    }

    that.update = update;
    that.wordExists = wordExists;
    return that;
};
module.exports = DataProvider;