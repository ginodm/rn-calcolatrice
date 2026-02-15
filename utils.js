// Esportiamo le funzioni somma e sottrazione utilizzando l'export named
export function somma(a, b) {
    return a + b;
  }
  
  export function sottrazione(a, b) {
    return a - b;
  }
  
  // Esportiamo una funzione di default
  export default function moltiplicazione(a, b) {
    return a * b;
  }
  
  // Aggiungiamo la funzione divisione
  export function divisione(a, b) {
    if (b === 0) {
      return 'Errore: Divisione per zero';
    }
    return a / b;
  }