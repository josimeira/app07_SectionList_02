import React from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, SectionList, StyleSheet 
} from 'react-native';

export default function Conteudo({ 
  tarefa, setTarefa, data, setData, adicionar, lista, excluir 
}) {
  return (
    <View style={styles.container}>
      {/* Área de Inputs e Botão de Adicionar */}
      <View style={styles.inputArea}>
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
        <TouchableOpacity style={styles.botao} onPress={adicionar}>
          <Text style={styles.textoBotao}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de Tarefas (SectionList) conforme imagem image_cc5aa2.png */}
      <SectionList
        sections={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item, section }) => (
          <TouchableOpacity 
            style={styles.item} 
            onPress={() => excluir(section.title, item.id)}
          >
            <Text style={styles.textoItem}>{item.nome}</Text>
          </TouchableOpacity>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.headerSecao}>
            <Text style={styles.textoHeader}>{title}</Text>
          </View>
        )}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  inputArea: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  input: {
    backgroundColor: '#ffcc80', // Cor amarelada dos inputs na imagem
    width: '80%',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#800000', // Cor bordô do botão na imagem
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginTop: 5,
  },
  textoBotao: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  },
  item: {
    backgroundColor: '#f5f5f5',
    padding: 15,
    marginHorizontal: 25,
    marginBottom: 8,
    borderRadius: 5,
  },
  textoItem: {
    fontSize: 16,
    color: '#333',
  },
  headerSecao: {
    backgroundColor: '#e0e0e0',
    padding: 8,
    marginHorizontal: 25,
    marginTop: 15,
    marginBottom: 5,
    borderRadius: 3,
  },
  textoHeader: {
    fontWeight: 'bold',
    color: '#000',
  }
});