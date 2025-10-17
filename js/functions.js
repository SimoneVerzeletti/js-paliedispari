//PALINDROMA
/**
 *
 * @param {sting} word
 * @returns {string}
 */

function palindrome(word) {
  for (let i = 0; i < word.length / 2; i++) {
    const halfWord = word[i];
    if (halfWord !== word[word.length - 1 - i]) {
      return "La parola " + word + " non è palindroma";
    }
  }
  return "La parola " + word + " è palindroma";
}

//PARI E DISPARI

function inserimentoCorretto(sceltaUtente, numUtente) {
  const sceltaCorretta = sceltaUtente === "pari" || sceltaUtente === "dispari";
  const numCorretto = numUtente >= 1 && numUtente <= 6;
  return sceltaCorretta && numCorretto;
}

function numRandom() {
  const min = 1;
  const max = 6;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
