/*
//PALINDROMA
//Inserimento della parola dall'utente
const word = prompt("Inserire la parola da controllare").toLocaleLowerCase();

//Stampo il risultato della funzione palindrome scritta da me
console.log(palindrome(word));
*/
//PARI E DISPARI
const sceltaUtente = prompt(
  "Pari o dispari, qual'è la tua scelta?"
).toLocaleLowerCase();
const numUtente = parseInt(prompt("Inserire un numero da 1 a 6"));
const numeroRandom = numRandom();
const sommaNumeri = numeroRandom + numUtente;

console.log(
  "Hai inserito il numero " + numUtente + " e scelto " + sceltaUtente
);
console.log("Il numero random è " + numeroRandom);

if (!inserimentoCorretto(sceltaUtente, numUtente)) {
  console.log(
    "Non hai inserito correttamente i dati, ricarica e inserisci correttamente i dati. Scrivi Pari o Dispari e un numero da 1 a 6 in cifre"
  );
} else {
  if (sommaNumeri % 2 === 0) {
    const identitaNumero = "pari";

    if (sceltaUtente === identitaNumero) {
      console.log("Hai vinto");
    } else {
      console.log("Hai perso");
    }
  } else {
    const identitaNumero = "dispari";
    if (sceltaUtente === identitaNumero) {
      console.log("Hai vinto");
    } else {
      console.log("Hai perso");
    }
  }
}
