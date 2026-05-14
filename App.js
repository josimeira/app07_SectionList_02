import React, { useState } from 'react';
import { 
  StyleSheet, View, SectionList, Text, 
  TextInput, TouchableOpacity, Alert, SafeAreaView 
} from 'react-native';

// Importando os componentes conforme exigido no desafio
import Cabecalho from './src/components/Cabecalho';
import Rodape from './src/components/Rodape';

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [data, setData] = useState('');
  const [listaTarefas, setListaTarefas] = useState([]);

  // Função para adicionar nova tarefa agrupada por data
  const adicionarTarefa = () => {
    if (!tarefa || !data) {
      Alert.alert("Erro", "Preencha a tarefa e a data!");
      return;
    }

    const novaLista = [...listaTarefas];
    const indexSecao = novaLista.findIndex(secao => secao.title === data);

    if (indexSecao > -1) {
      novaLista[indexSecao].data.push({ id: Math.random().toString(), nome: tarefa });
    } else {
      novaLista.push({
        title: data,
        data: [{ id: Math.random().toString(), nome: tarefa }]
      });
    }

    // Ordenar por data (simplificado)
    novaLista.sort((a, b) => a.title.localeCompare(b.title));
    
    setListaTarefas(novaLista);
    setTarefa('');
    setData('');
  };

  // Função de exclusão com alerta de confirmação conforme imagem image_cc5aa2.png
  const confirmarExclusao = (secaoTitle, itemId) => {
    Alert.alert(
      "Excluir Tarefa",
      "Deseja remover esta tarefa definitivamente?",
      [
        { text: "Não", style: "cancel" },
        { text: "Sim", onPress: () => excluirTarefa(secaoTitle, itemId) }
      ]
    );
  };

  const excluirTarefa = (secaoTitle, itemId) => {
    const novaLista = listaTarefas.map(secao => {
      if (secao.title === secaoTitle) {
        return { ...secao, data: secao.data.filter(item => item.id !== itemId) };
      }
      return secao;
    }).filter(secao => secao.data.length > 0);
    
    setListaTarefas(novaLista);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Cabecalho />
      
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input} 
          placeholder="Digite a tarefa" 
          value={tarefa}
          onChangeText={setTarefa}
        />
        <TextInput 
          style={styles.input} 
          placeholder="Data (ex: 10/05/2026)" 
          value={data}
          onChangeText={setData}
        />
        <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
          <Text style={styles.textoBotao}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <SectionList
        sections={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item, section }) => (
          <TouchableOpacity 
            style={styles.item} 
            onLongPress={() => confirmarExclusao(section.title, item.id)}
          >
            <Text>{item.nome}</Text>
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.headerSecao}>
            <Text style={styles.textoHeaderSecao}>{title}</Text>
          </View>
        )}
      />

      <Rodape />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#6b8e6b' }, // Cor verde conforme imagem
  inputContainer: { padding: 20, alignItems: 'center' },
  input: { 
    backgroundColor: '#ffe082', 
    width: '80%', 
    padding: 10, 
    borderRadius: 5, 
    marginBottom: 10 
  },
  botao: { backgroundColor: '#8b0000', padding: 15, borderRadius: 5, width: '40%', alignItems: 'center' },
  textoBotao: { color: 'white', fontWeight: 'bold' },
  item: { backgroundColor: '#f0f0f0', padding: 15, marginHorizontal: 20, marginBottom: 5, borderRadius: 5 },
  headerSecao: { backgroundColor: '#e0e0e0', padding: 5, marginHorizontal: 20, marginTop: 10 },
  textoHeaderSecao: { fontWeight: 'bold' }
});