import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
} from 'react-native';

export default function ValueInputScreen({ route, navigation }) {
  const { operazione } = route.params; // Ottieni l'operazione selezionata
  const [valore1, setValore1] = useState('');
  const [valore2, setValore2] = useState('');

  const calcolaRisultato = () => {
    navigation.navigate('Risultato', { operazione, valore1, valore2 }); // Passa i valori e l'operazione
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.container}>
            <Text style={styles.title}>Inserisci i valori</Text>
            <TextInput
              style={styles.input}
              placeholder="Inserisci il primo valore"
              keyboardType="numeric"
              value={valore1}
              onChangeText={setValore1}
            />
            <TextInput
              style={styles.input}
              placeholder="Inserisci il secondo valore"
              keyboardType="numeric"
              value={valore2}
              onChangeText={setValore2}
            />
            <TouchableOpacity
              style={styles.button}
              onPress={calcolaRisultato}
            >
              <Text style={styles.buttonText}>Calcola</Text>
            </TouchableOpacity>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </KeyboardAvoidingView>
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
  input: {
    width: '80%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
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