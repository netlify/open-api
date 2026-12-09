/* eslint-env browser */
var init = function () {
  window.addEventListener('load', redirectToNewHash)
}

// The previous API documentation used different fragments. We redirect those
// to the new links.
var redirectToNewHash = function () {
  var oldHash = OLD_HASH_REGEXP.exec(document.location.hash)
  if (oldHash === null) {
    return
  }

  document.location.hash = '#operation/' + oldHash[1]
}

var OLD_HASH_REGEXP = /^#\/default\/(.+)/

init()
