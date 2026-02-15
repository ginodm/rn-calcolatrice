import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function OperationSelectionScreen({ navigation }) {
  const [operazione, setOperazione] = useState('somma');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seleziona un'operazione</Text>
      <Picker
        selectedValue={operazione}
        style={styles.picker}
        onValueChange={(itemValue) => setOperazione(itemValue)}
      >
        <Picker.Item label="Somma" value="somma" />
        <Picker.Item label="Sottrazione" value="sottrazione" />
        <Picker.Item label="Moltiplicazione" value="moltiplicazione" />
        <Picker.Item label="Divisione" value="divisione" />
      </Picker>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Valori', { operazione })}
      >
        <Text style={styles.buttonText}>Avanti</Text>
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
    fontWeight: 'bold',
    marginBottom: 16,
  },
  picker: {
    width: '80%',
    height: 60,
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#007BFF', // Colore di sfondo del pulsante
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 18,
    marginTop: 150,
  },
  buttonText: {
    color: '#FFFFFF', // Colore del testo
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});