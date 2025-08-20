// function([string1, string2],target id,[color1,color2])    
consoleText(['HTML','CSS','JavaScript','SASS','Bootstrap'], 'card-text',['#fff']);

function consoleText(cardWords, cardId, cardColors) {
  if (cardColors === undefined) cardColors = ['#fff'];
  var cardVisibile = true;
  var cardConsole = document.getElementById('card-console');
  var cardLetterCount = 1;
  var cardX = 1;
  var cardWaiting = false;
  var cardTarget = document.getElementById(cardId)
  // cardTarget.setAttribute('style', 'color:' + cardColors[0]);
  window.setInterval(function() {

    if (cardLetterCount === 0 && cardWaiting === false) {
      cardWaiting = true;
      cardTarget.innerHTML = cardWords[0].substring(0, cardLetterCount)
      window.setTimeout(function() {
        var cardUsedColor = cardColors.shift();
        cardColors.push(cardUsedColor);
        var cardUsedWord = cardWords.shift();
        cardWords.push(cardUsedWord);
        cardX = 1;
        cardTarget.setAttribute('style', 'color:' + cardColors[0])
        cardLetterCount += cardX;
        cardWaiting = false;
      }, 1000)
    } else if (cardLetterCount === cardWords[0].length + 1 && cardWaiting === false) {
      cardWaiting = true;
      window.setTimeout(function() {
        cardX = -1;
        cardLetterCount += cardX;
        cardWaiting = false;
      }, 1000)
    } else if (cardWaiting === false) {
      cardTarget.innerHTML = cardWords[0].substring(0, cardLetterCount)
      cardLetterCount += cardX;
    }
  }, 120)
  window.setInterval(function() {
    if (cardVisibile === true) {
      // cardConsole.className = 'card-console-underscore hidden'
      cardVisibile = false;

    } else {
      // cardConsole.className = 'card-console-underscore'

      cardVisibile = true;
    }
  }, 400)
}

