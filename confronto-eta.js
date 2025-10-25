/*
 * Calcolare qualle delle due età inserite dall'utente è maggiore
 */

// input: recupero i dati dall'utente
const inputMario = prompt("Inserisci l'età di Mario");
const inputPeppe = prompt("Inserisci l'età di Peppe");
let risultato = null;

// elaborazione: verifico quale dei due dati è maggiore
const etaMario = parseInt(inputMario);
const etaPeppe = parseInt(inputPeppe);

if ( etaMario > etaPeppe ) {
    risultato = "Mario è più vecchio";
} else if ( etaMario < etaPeppe ) {
    risultato = "Povero peppeniello";
} else {
    risultato = "Sono coetanei";
}

// output: stampo il risultato
alert(risultato);