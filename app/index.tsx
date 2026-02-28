import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ListaTarefas() {
  const [tarefa, setTarefa] = useState("");
  const [lista, setLista] = useState<
    { id: string; nome: string; data: string }[]
  >([]);

  function formatarData() {
    const agora = new Date();
    const dia = String(agora.getDate()).padStart(2, "0");
    const mes = String(agora.getMonth() + 1).padStart(2, "0");
    const ano = agora.getFullYear();
    const hora = String(agora.getHours()).padStart(2, "0");
    const min = String(agora.getMinutes()).padStart(2, "0");
    const seg = String(agora.getSeconds()).padStart(2, "0");
    return `${dia}/${mes}/${ano} ${hora}:${min}:${seg}`;
  }

  function adicionarTarefa() {
    if (!tarefa.trim()) return;

    const nova = {
      id: Date.now().toString(),
      nome: tarefa,
      data: formatarData(),
    };

    setLista([nova, ...lista]);
    setTarefa("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha Lista de Tarefas 💖</Text>

      <TextInput
        placeholder="Digite sua tarefa..."
        value={tarefa}
        onChangeText={setTarefa}
        style={styles.input}
      />

      <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
        <Text style={styles.textoBotao}>Adicionar</Text>
      </TouchableOpacity>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.data}>{item.data}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFE4F2",
    padding: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#C71585",
  },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#FFB6C1",
  },
  botao: {
    backgroundColor: "#FF69B4",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 20,
  },
  textoBotao: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  card: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#C71585",
  },
  data: {
    fontSize: 12,
    color: "gray",
    marginTop: 4,
  },
});