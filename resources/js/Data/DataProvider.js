/* eslint-env browser */
/* global request */

var LetterPoker = LetterPoker || {};
LetterPoker.DataProvider = (function () {
  "use strict";

  const API_URL = "https://en.wiktionary.org/w/api.php?action=query&origin=*&format=json&titles={{title}}",
    KEY = "key";
  var that = {},
    data;

  function onSuccess(callback, dataForQuery) {
    data[KEY] = JSON.parse(dataForQuery);
    callback();
  }

  function update(callback, query) {
    var options;
    data = {};
    options = {
      url: API_URL.replace("{{title}}", query),
      success: onSuccess.bind(query, callback),
    };
    //TODO: on success failed
    request.get(options);
  }

  function entryExists() {
    if (parseInt(Object.keys(data[KEY].query.pages)[0]) === -1) {
      return false;
    }
    return true;
  }

  that.update = update;
  that.entryExists = entryExists;
  return that;
}());