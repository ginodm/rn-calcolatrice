import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Benvenuto!</Text>
      <Text style={styles.subtitle}>Lezione: Passaggio di parametri tra screen</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Seleziona Operazione')} // Naviga alla schermata successiva
      >
        <Text style={styles.buttonText}>Inizia</Text>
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
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#007BFF', // Colore di sfondo del pulsante
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 80,
    marginTop: 16,
  },
  buttonText: {
    color: '#FFFFFF', // Colore del testo
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});