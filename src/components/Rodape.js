import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Rodape() {
  return (
    <View style={styles.container}>
      <View style={styles.circuloLogo}><Text style={styles.textoLogo}>Jm</Text></View>
      <Text style={styles.texto}>Josiane Meira</Text>
      <Text style={styles.texto}>dd/mm/aaaa</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 10,
    margin: 20,
    borderRadius: 5
  },
  circuloLogo: { backgroundColor: '#1a1a1a', borderRadius: 50, padding: 5 },
  textoLogo: { color: 'white', fontWeight: 'bold' },
  texto: { color: '#666' }
});