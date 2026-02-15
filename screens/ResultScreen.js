import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import moltiplicazione, { somma, sottrazione, divisione } from '../utils';

export default function ResultScreen({ route, navigation }) {
  const { operazione, valore1, valore2 } = route.params;
  const num1 = parseFloat(valore1);
  const num2 = parseFloat(valore2);

  let risultato;
  switch (operazione) {
    case 'somma':
      risultato = somma(num1, num2);
      break;
    case 'sottrazione':
      risultato = sottrazione(num1, num2);
      break;
    case 'moltiplicazione':
      risultato = moltiplicazione(num1, num2);
      break;
    case 'divisione':
      risultato = divisione(num1, num2);
      break;
    default:
      risultato = 'Operazione non valida';
  }

  // Mappa per tradurre i nomi delle operazioni
  const nomiOperazioni = {
    somma: 'Somma',
    sottrazione: 'Sottrazione',
    moltiplicazione: 'Moltiplicazione',
    divisione: 'Divisione',
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>il Risultato</Text>
      <Text style={styles.result}>
        Dell'operazione {nomiOperazioni[operazione]} è:
      </Text>
      <Text style={styles.resultValue}>{risultato}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Benvenuto')}
      >
        <Text style={styles.buttonText}>Torna al Benvenuto</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
  },
  result: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  resultValue: {
    fontSize: 36, // Dimensione grande per il valore del risultato
    fontWeight: 'bold',
    color: '#007BFF', // Colore per evidenziare il risultato
    marginBottom: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007BFF', // Colore di sfondo del pulsante
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 18,
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF', // Colore del testo
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});