import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function Cabecalho() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>SECTIONLIST</Text>
      {/* Ícone de checklist aproximado */}
      <Text style={{fontSize: 50}}>📋</Text>
      <Text style={styles.subtitulo}>Lista de Tarefas</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginTop: 40 },
  titulo: { fontSize: 28, color: 'white', fontWeight: 'bold' },
  subtitulo: { fontSize: 22, color: '#ff6347', fontWeight: 'bold', marginTop: 10 },
});