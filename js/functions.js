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
