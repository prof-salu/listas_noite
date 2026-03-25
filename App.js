import { StyleSheet, Text, View, TextInput, Button, 
         ScrollView, FlatList } from 'react-native';

import { useState } from 'react';

export default function App() {
  const [lista_tarefas, set_lista_tarefas] = useState([
    {id : 1, tarefa : 'Estudar para o simulado 01'},
    {id : 2, tarefa : 'Ir a farmacia'},
    {id : 3, tarefa : 'Limpar a caixa de areia'},
    {id : 4, tarefa : 'Botar roupa no varal'},
    {id : 5, tarefa : 'Formatar o pc da vovo'},
  ]);

  const [tarefa, set_tarefa] = useState('');

  function adicionar_tarefa(){
    if(tarefa.trim() === ''){
      return;
    }
    const nova_tarefa = {
      id : (Date.now()),
      tarefa : tarefa
    }

    set_lista_tarefas([...lista_tarefas, nova_tarefa]);
    set_tarefa('');
  }

  function remover_tarefa(id){
    const nova_lista = lista_tarefas.filter((item) => item.id !== id);
    set_lista_tarefas(nova_lista);
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput 
          value={tarefa}
          onChangeText={set_tarefa}
          style={styles.entrada} 
          placeholder='Nova tarefa' />
        <Button title='Adicionar' onPress={adicionar_tarefa}/>
      </View>

      {lista_tarefas.length !== 0 
                  ? (<FlatList 
                    /*data ==> elementos a serem exibidos */
                    data={lista_tarefas} 
                    /*renderItem ==> como renderizar os itens da lista */
                    renderItem={({item}) => (
                      <View style={styles.containerTarefa}>
                        <Text style={styles.textoTarefa}>{item.tarefa}</Text>
                        <Button title='Apagar' color={'red'} onPress={() => remover_tarefa(item.id)}/>
                      </View>
                    )}
                    /*keyExtractor ==> indicacao da chave unica de cada elemento da lista */
                    keyExtractor={item => item.id}
                    />)
                  : (<Text>Lista vazia</Text>)}


    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: '#fff', alignItems: 'center',
    justifyContent: 'center',
  }, inputContainer: {
    flexDirection: 'row',
  }, entrada: {
    borderWidth: 1, borderRadius: 10, padding: 5, width: 200,
    marginRight: 10,
  }, containerTarefa: {
    flexDirection: 'row', backgroundColor: '#ccc', width: 300, 
    marginTop: 10, borderRadius: 10, padding: 10, 
  }, textoTarefa: {
    width: 220, alignContent: 'center'
  }
});
