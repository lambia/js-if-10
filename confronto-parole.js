/*
 * Confrontare due parole fornite dall'utente e verificare quale è la più grande
*/

//Recuperare due parole fornite dall'utente
const parolaUno = prompt("Inserisci la prima parola");
const parolaDue = prompt("Inserisci la seconda parola");
let risultato = null;

//Verifico quale delle due è più grande
if (parolaUno.length > parolaDue.length) {
    console.log(`${parolaUno.length} E' MAGGIORE DI ${parolaDue.length}`);
    risultato = `${parolaUno} è più lunga di ${parolaDue}`;
} else if (parolaUno.length < parolaDue.length) {
    console.log(`${parolaDue.length} E' MAGGIORE DI ${parolaUno.length}`);
    risultato = `${parolaDue} è più lunga di ${parolaUno}`;
} else {
    console.log(`${parolaDue.length} E' UGUALE A ${parolaUno.length}`);
    risultato = `${parolaUno} e ${parolaDue} hanno la stessa lunghezza`;
}

//Informo l'utente sull'esito
alert(risultato);